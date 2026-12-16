// Exp 3: Basic HTTP server using http.createServer()
// Responds with "Hello World" and returns headers + status code

const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  const headers = {
    "Content-Type": "text/plain",
    "X-Powered-By": "Node.js",
    "X-Student-Lab": "FSD-3rd-Sem-Exp-03",
  };

  res.writeHead(200, "OK", headers);
  res.end("Hello World");
});

server.listen(PORT, () => {
  console.log(`Exp 3 Server running at http://localhost:${PORT}`);
});
