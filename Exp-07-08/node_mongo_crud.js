// Exp 7 & Exp 8 (Node.js version using MongoDB driver)
// Make sure MongoDB is running locally or set MONGO_URI environment variable.

const { MongoClient } = require("mongodb");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";

async function run() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB");

    // Exp 7: Select studentDB and create students collection
    const db = client.db(DB_NAME);
    const existing = await db.listCollections({ name: "students" }).toArray();
    if (existing.length === 0) {
      await db.createCollection("students");
      console.log("Created collection: students");
    }
    const students = db.collection("students");

    // Exp 8.1: Insert 5 student records
    await students.deleteMany({});
    await students.insertMany([
      { name: "Aryan", age: 19, course: "B.Tech CSE", semester: 3 },
      { name: "Riya", age: 21, course: "B.Tech IT", semester: 3 },
      { name: "Kabir", age: 22, course: "B.Tech CSE", semester: 3 },
      { name: "Sneha", age: 20, course: "B.Tech ECE", semester: 3 },
      { name: "Rohan", age: 23, course: "B.Tech ME", semester: 3 },
    ]);
    console.log("\nInserted 5 student records.");

    // Exp 8.2: Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log("\nStudents older than 20:");
    console.table(olderThan20.map(({ name, age, course }) => ({ name, age, course })));

    // Exp 8.3: Update a student's age using $set
    await students.updateOne({ name: "Aryan" }, { $set: { age: 21 } });
    const updated = await students.findOne({ name: "Aryan" });
    console.log("\nUpdated Aryan's age using $set:", updated);

    // Exp 8.4: Delete one student
    await students.deleteOne({ name: "Rohan" });
    const remaining = await students.find().toArray();
    console.log("\nAfter deleting Rohan, remaining students:", remaining.length);
    console.table(remaining.map(({ name, age, course }) => ({ name, age, course })));
  } finally {
    await client.close();
  }
}

run().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
