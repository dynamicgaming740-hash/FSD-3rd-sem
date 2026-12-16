// Exp 1 - Part 3: Visualize the Node.js Event Loop
// Order: Synchronous code -> process.nextTick -> Promises -> setTimeout / setImmediate

console.log("1. [Sync] Script started");

setTimeout(() => {
  console.log("[Timer Phase] setTimeout (0ms) executed");
}, 0);

setImmediate(() => {
  console.log("[Check Phase] setImmediate executed");
});

Promise.resolve().then(() => {
  console.log("4. [Microtask] Promise.then executed");
});

process.nextTick(() => {
  console.log("3. [NextTick Queue] process.nextTick executed");
});

console.log("2. [Sync] Script ended (call stack empty)");
