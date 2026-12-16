# Experiments 7 & 8: MongoDB Setup & CRUD Operations

## Experiment 7: Setup & Database Creation
1. Install MongoDB Community Server locally (or create a free cluster on MongoDB Atlas).
2. Open MongoDB Shell (`mongosh`):
```js
use studentDB
db.createCollection("students")
```

## Experiment 8: CRUD Queries on `studentDB.students`
Run the interactive queries in `mongosh`:

```js
// 1. Insert 5 student records
db.students.insertMany([
  { name: "Aryan", age: 19, course: "B.Tech CSE", semester: 3 },
  { name: "Riya", age: 21, course: "B.Tech IT", semester: 3 },
  { name: "Kabir", age: 22, course: "B.Tech CSE", semester: 3 },
  { name: "Sneha", age: 20, course: "B.Tech ECE", semester: 3 },
  { name: "Rohan", age: 23, course: "B.Tech ME", semester: 3 }
])

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } })

// 3. Update a student's age using $set
db.students.updateOne({ name: "Aryan" }, { $set: { age: 21 } })

// 4. Delete one student
db.students.deleteOne({ name: "Rohan" })
```

### Run via Script
- Using `mongosh`:
  ```bash
  mongosh --file mongosh_commands.js
  ```
- Using Node.js:
  ```bash
  npm install
  npm start
  ```
