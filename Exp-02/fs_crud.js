// Exp 2: Perform CRUD operations on files using the fs module
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "student_notes.txt");

// 1. Create
fs.writeFileSync(filePath, "Hello World\nName: Aryan\nCourse: B.Tech CSE");
console.log("1. File created.");

// 2. Read
const initialContent = fs.readFileSync(filePath, "utf-8");
console.log("2. File content after create:\n" + initialContent);

// 3. Update (Append)
fs.appendFileSync(filePath, "\nSemester: 3rd");
const updatedContent = fs.readFileSync(filePath, "utf-8");
console.log("3. File content after update:\n" + updatedContent);

// 4. Delete
fs.unlinkSync(filePath);
console.log("4. File deleted successfully.");
