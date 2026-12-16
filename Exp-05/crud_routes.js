// Exp 5: Create routes that handle GET, POST, PUT, DELETE in Node.js (http module)

const http = require("http");

const PORT = 3000;

let students = [
  { id: 1, name: "Aryan", branch: "CSE" },
  { id: 2, name: "Riya", branch: "IT" },
];
let nextId = 3;

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error("Invalid JSON body"));
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const urlParts = req.url.split("/").filter(Boolean);

  // Home route
  if (req.url === "/" && req.method === "GET") {
    return sendJSON(res, 200, {
      message: "Node.js CRUD Routes Server",
      endpoints: [
        "GET /students",
        "POST /students",
        "PUT /students/:id",
        "DELETE /students/:id",
      ],
    });
  }

  // GET /students - Read all students
  if (req.url === "/students" && req.method === "GET") {
    return sendJSON(res, 200, students);
  }

  // POST /students - Create a new student
  if (req.url === "/students" && req.method === "POST") {
    try {
      const data = await readBody(req);
      if (!data.name || !data.branch) {
        return sendJSON(res, 400, { error: "name and branch are required" });
      }
      const newStudent = { id: nextId++, name: data.name, branch: data.branch };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // PUT /students/:id - Update a student
  if (urlParts[0] === "students" && urlParts[1] && req.method === "PUT") {
    const id = Number(urlParts[1]);
    const student = students.find((s) => s.id === id);
    if (!student) {
      return sendJSON(res, 404, { error: "Student not found" });
    }
    try {
      const data = await readBody(req);
      if (data.name) student.name = data.name;
      if (data.branch) student.branch = data.branch;
      return sendJSON(res, 200, student);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // DELETE /students/:id - Delete a student
  if (urlParts[0] === "students" && urlParts[1] && req.method === "DELETE") {
    const id = Number(urlParts[1]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: "Student not found" });
    }
    const deleted = students.splice(index, 1)[0];
    return sendJSON(res, 200, { message: "Student deleted", student: deleted });
  }

  sendJSON(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Exp 5 CRUD Server running on http://localhost:${PORT}`);
});
