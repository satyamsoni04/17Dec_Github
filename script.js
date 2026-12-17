const heading = document.querySelector("#heading");
const button = document.querySelector("#changeButton");
const description = document.querySelector("#description");
const clickCount = document.querySelector("#clickCount");

const messages = [
  { title: "Hello, World!", detail: "The original welcome message." },
  {
    title: "Welcome to the page!",
    detail: "This page is now more interactive.",
  },
  {
    title: "Have a great day!",
    detail: "A little positivity goes a long way.",
  },
  {
    title: "You clicked the button!",
    detail: "JavaScript is responding to your action.",
  },
];

let messageIndex = 0;
let clicks = 0;

button.addEventListener("click", () => {
  messageIndex = (messageIndex + 1) % messages.length;
  clicks += 1;

  heading.textContent = messages[messageIndex].title;
  description.textContent = messages[messageIndex].detail;
  clickCount.textContent = clicks;
});
