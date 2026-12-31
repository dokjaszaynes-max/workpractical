const messageBtn = document.querySelector("#messageBtn");
const resetBtn = document.querySelector("#resetBtn");
const vibeMessage = document.querySelector("#vibeMessage");

const messages = [
  "Keep going, your great life is waiting ahead!",
  "Plot twist: you're actually good at coding.",
  "Warning: clicking this button too much may cause sudden urges to read another chapter.",
  "If this website had a soundtrack, it would be 100% chill lo-fi.",
  "Kittens + purple aesthetic = peak web design.",
  "One does not simply stop at 'just one more episode' or 'one more line of CSS.'",
  "Congratulations! You found the secret button. Your prize is... another message."
];

let index = 0;

messageBtn.addEventListener("click", function () {
  vibeMessage.textContent = messages[index];
  index = index + 1;

  if (index >= messages.length) {
    index = 0;
  }
});

resetBtn.addEventListener("click", function () {
  index = 0;
  vibeMessage.textContent = "Click the button below to see a tip!";
});
