let changeColor = document.getElementById("changeColor");
const showMessage = document.getElementById("showMessage");
const counter = document.getElementById("counter");
const counterValue = document.getElementById("counterValue");
const messageOutput = document.getElementById("messageOutput");

let colorIdx = 0;
let count = 0;

const bgColors = ["#f5efe6", "#d98ca3", "#dce8df"];

changeColor.addEventListener("click", () => {
  colorIdx = (colorIdx + 1) % bgColors.length;
  document.body.style.backgroundColor = bgColors[colorIdx];
});

showMessage.addEventListener("click", () => {
  messageOutput.textContent = "Button clicked! Here is your message.";
});

counter.addEventListener("click", () => {
  count += 1;
  counterValue.textContent = count;
});

/* Input Section */
const textInput = document.getElementById("textInput");
const liveText = document.getElementById("liveText");
const charCount = document.getElementById("charCount");

textInput.addEventListener("input", (e) => {
  const text = e.target.value;
  liveText.textContent = text === "" ? "-" : text;
  charCount.textContent = text.length;
});

/* Mouse Events */
const mouseBox = document.getElementById("mouseBox");

const originalText = "Hover Over Me!";

mouseBox.addEventListener("mouseenter", () => {
  mouseBox.querySelector("h3").textContent = "Mouse Entered!";
});

mouseBox.addEventListener("mouseleave", () => {
  mouseBox.querySelector("h3").textContent = originalText;
});

mouseBox.addEventListener("click", () => {
  mouseBox.style.backgroundColor = "#d98ca3";
  mouseBox.style.border = "2px solid #68432f";
});

/* Keyboard Events */
const pressedKey = document.getElementById("pressedKey");

document.addEventListener("keydown", (e) => {
  pressedKey.textContent = e.key === " " ? "Space" : e.key;
});
