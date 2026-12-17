const heading = document.querySelector("#heading");
const button = document.querySelector("#changeButton");

const messages = [
  "Hello, World!",
  "Welcome to the page!",
  "Have a great day!",
  "You clicked the button!",
];

let messageIndex = 0;

button.addEventListener("click", () => {
  messageIndex = (messageIndex + 1) % messages.length;
  heading.textContent = messages[messageIndex];
});
