// Optional tiny Java server: serves the portfolio and accepts contact form posts.
// Uses only Java's built-in HTTP server. Run from the project folder with:
//   javac java/PortfolioServer.java
//   java -cp java PortfolioServer
// Then visit http://localhost:8080
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import java.io.*;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class PortfolioServer {
    private static final Path ROOT = Paths.get(".").toAbsolutePath().normalize();

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
        server.createContext("/contact", PortfolioServer::handleContact);
        server.createContext("/", PortfolioServer::serveFiles);
        server.setExecutor(null);
        server.start();
        System.out.println("Portfolio running at http://localhost:8080");
    }

    private static void serveFiles(HttpExchange exchange) throws IOException {
        String requested = exchange.getRequestURI().getPath();
        if (requested.equals("/")) requested = "/index.html";
        Path file = ROOT.resolve("." + requested).normalize();
        if (!file.startsWith(ROOT) || !Files.exists(file) || Files.isDirectory(file)) {
            send(exchange, 404, "Not found");
            return;
        }
        String type = "text/plain; charset=UTF-8";
        String name = file.getFileName().toString();
        if (name.endsWith(".html")) type = "text/html; charset=UTF-8";
        else if (name.endsWith(".css")) type = "text/css; charset=UTF-8";
        else if (name.endsWith(".js")) type = "application/javascript; charset=UTF-8";
        exchange.getResponseHeaders().set("Content-Type", type);
        byte[] bytes = Files.readAllBytes(file);
        exchange.sendResponseHeaders(200, bytes.length);
        try (OutputStream out = exchange.getResponseBody()) { out.write(bytes); }
    }

    private static void handleContact(HttpExchange exchange) throws IOException {
        if (!exchange.getRequestMethod().equalsIgnoreCase("POST")) {
            send(exchange, 405, "POST required");
            return;
        }
        String body = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
        Map<String, String> values = new HashMap<>();
        for (String pair : body.split("&")) {
            String[] parts = pair.split("=", 2);
            if (parts.length == 2) values.put(URLDecoder.decode(parts[0], "UTF-8"),
                    URLDecoder.decode(parts[1], "UTF-8"));
        }
        String entry = "\\n--- New portfolio message ---\\n"
                + "Name: " + values.getOrDefault("name", "") + "\\n"
                + "Email: " + values.getOrDefault("email", "") + "\\n"
                + "Subject: " + values.getOrDefault("subject", "") + "\\n"
                + "Message: " + values.getOrDefault("message", "") + "\\n";
        Files.writeString(ROOT.resolve("messages.txt"), entry, StandardCharsets.UTF_8,
                StandardOpenOption.CREATE, StandardOpenOption.APPEND);
        send(exchange, 200, "Message saved locally. Thank you!");
    }

    private static void send(HttpExchange exchange, int status, String message) throws IOException {
        byte[] bytes = message.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=UTF-8");
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream out = exchange.getResponseBody()) { out.write(bytes); }
    }
}
