// Exp 7 & Exp 8: MongoDB Shell (mongosh) Script
// Run with: mongosh --file mongosh_commands.js

// Exp 7: Create/switch to database "studentDB" and create "students" collection
use("studentDB");
db.createCollection("students");
print("--- Exp 7: Database 'studentDB' and collection 'students' created ---");

// Exp 8.1: Insert 5 student records
db.students.insertMany([
  { name: "Aryan", age: 19, course: "B.Tech CSE", semester: 3 },
  { name: "Riya", age: 21, course: "B.Tech IT", semester: 3 },
  { name: "Kabir", age: 22, course: "B.Tech CSE", semester: 3 },
  { name: "Sneha", age: 20, course: "B.Tech ECE", semester: 3 },
  { name: "Rohan", age: 23, course: "B.Tech ME", semester: 3 }
]);
print("\n--- Exp 8.1: Inserted 5 student records ---");
printjson(db.students.find().toArray());

// Exp 8.2: Find all students older than 20
print("\n--- Exp 8.2: Students older than 20 ---");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// Exp 8.3: Update a student's age using $set
db.students.updateOne(
  { name: "Aryan" },
  { $set: { age: 21 } }
);
print("\n--- Exp 8.3: Updated Aryan's age to 21 ---");
printjson(db.students.findOne({ name: "Aryan" }));

// Exp 8.4: Delete one student
db.students.deleteOne({ name: "Rohan" });
print("\n--- Exp 8.4: Deleted student Rohan. Remaining records: ---");
printjson(db.students.find().toArray());
