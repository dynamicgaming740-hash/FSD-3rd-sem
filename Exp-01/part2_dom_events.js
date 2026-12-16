// Exp 1 - Part 2: Simulate DOM-like event handling in Node.js using events
const EventEmitter = require("events");

// Simulated DOM Element class
class DOMElement extends EventEmitter {
  constructor(tag, id) {
    super();
    this.tag = tag;
    this.id = id;
  }

  addEventListener(eventName, callback) {
    this.on(eventName, callback);
  }

  dispatchEvent(eventName, eventData = {}) {
    console.log(`[DOM] Dispatching "${eventName}" on <${this.tag} id="${this.id}">`);
    this.emit(eventName, {
      target: { tag: this.tag, id: this.id },
      type: eventName,
      ...eventData,
    });
  }
}

const submitBtn = new DOMElement("button", "submit-btn");
const nameInput = new DOMElement("input", "username");

// Attach DOM-like event listeners
nameInput.addEventListener("input", (event) => {
  console.log(`Input changed on #${event.target.id}: value = "${event.value}"`);
});

submitBtn.addEventListener("mouseover", (event) => {
  console.log(`Mouse hovered over #${event.target.id}`);
});

submitBtn.addEventListener("click", (event) => {
  console.log(`Button #${event.target.id} was clicked at ${event.timestamp}`);
});

// Simulate user interactions
nameInput.dispatchEvent("input", { value: "Aryan" });
submitBtn.dispatchEvent("mouseover");
submitBtn.dispatchEvent("click", { timestamp: new Date().toLocaleTimeString() });
