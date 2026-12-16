// Exp 1 - Part 1: Custom EventEmitter that triggers "greet" and "exit"
const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

// Register listener for "greet" event
myEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js EventEmitter.`);
});

// Register listener for "exit" event
myEmitter.on("exit", (code) => {
  console.log(`Exiting program with status code: ${code}`);
});

// Trigger the events
myEmitter.emit("greet", "Aryan");
myEmitter.emit("greet", "Student");
myEmitter.emit("exit", 0);
