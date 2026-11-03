//Using Node.js's built-in events module, create an EventEmitter. 
// Register multiple listeners for a response event,
//  then emit the event by passing name and id as arguments and display them in the console.
const EventEmitter = require("events");

const customEmitter = new EventEmitter();

customEmitter.on("response", (name, id) => {
  console.log(`Listener 1 - Data received: Name is ${name} and ID is ${id}`);
});

customEmitter.on("response", (name, id) => {
  console.log(`Listener 2 - Processing complete for ${name} (ID: ${id})`);
});

customEmitter.emit("response", "John Doe", 42);
