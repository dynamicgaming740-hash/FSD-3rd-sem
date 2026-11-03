// write a node.js program to create a basic HTTP server that handles differnt URL routes.
//the server should:
//display "Home Page"when the user visits /.
//display "About Page" when the user visits /about.
//return  404 status code and display "Page not found" for any invalid URL.
//provide a link to return to the home page on the 404 page.
//run the server on port 3000.
const http = require("http");

const server = http.createServer((req, res) => {
  // It's a good practice to handle routes first, then set the response.
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Home Page</h1>");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>About Page</h1>");
  } else {
    // 404 Fallback
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(`
        <h1>Page not found</h1>
        <p>The URL you requested does not exist.</p>
        <a href="/">Return to Home Page</a>
    `);
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is successfully running on http://localhost:${PORT}`);
});