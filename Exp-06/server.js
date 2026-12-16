// Exp 6: Express.js server that serves HTML files using the fs module
// Routes: /, /about, /contact

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

function serveHtml(res, fileName, statusCode = 200) {
  const filePath = path.join(__dirname, "views", fileName);
  fs.readFile(filePath, "utf-8", (err, htmlContent) => {
    if (err) {
      res.status(500).send("<h1>500 - Internal Server Error</h1>");
      return;
    }
    res.status(statusCode).type("html").send(htmlContent);
  });
}

app.get("/", (req, res) => {
  serveHtml(res, "index.html");
});

app.get("/about", (req, res) => {
  serveHtml(res, "about.html");
});

app.get("/contact", (req, res) => {
  serveHtml(res, "contact.html");
});

app.use((req, res) => {
  serveHtml(res, "404.html", 404);
});

app.listen(PORT, () => {
  console.log(`Exp 6 Express Server running at http://localhost:${PORT}`);
});
