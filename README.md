# Nihal — BCA Student Portfolio

A responsive student portfolio built with HTML5, CSS3, vanilla JavaScript, and an optional simple Java server.

## Folder structure
- `index.html` — page structure and content
- `css/style.css` — colors, layout, responsive design, and animations
- `js/script.js` — menu, theme toggle, reveal animation, typing effect, and form validation
- `java/PortfolioServer.java` — optional Java server to serve the site and save contact messages locally

## Run it
### Easiest (static site)
Open `index.html` in a browser. Most features work without a server; the contact form only validates and displays a demo message.

### Optional Java server
Install a JDK, open a terminal in this folder, and run:
```bash
javac java/PortfolioServer.java
java -cp java PortfolioServer
```
Visit `http://localhost:8080`. Contact submissions are appended to `messages.txt` locally. This is a learning/demo server, not production-secure hosting.

## Personalize it
1. Search `index.html` for `Nihal`, `YOUR-USERNAME`, `YOUR-PROFILE`, and `YOUR-EMAIL@example.com`.
2. Replace the photo placeholder with your own image and update its alt text.
3. Edit the About and Education sections to match your real details.
4. Remove any skills you haven't learned yet; label developing skills honestly.
5. Replace achievement, activity, and certificate placeholders with genuine records only. Add a real proof/certificate URL where available.
6. Update project descriptions, status labels, GitHub links, and live demo links to your own completed work.
7. Change colors and styling in `css/style.css`.

## Publish with GitHub
```bash
git init
git add .
git commit -m "Add personal portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```
