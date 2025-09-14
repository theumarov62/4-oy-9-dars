import { elError, elGood, mathSigns } from "./constants.js";
import {
  getRandomNumber,
  getRandomNumberArray,
  readyRandomNumbers,
  calc,
} from "./functions.js";

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");

let timer;
let timeLimit = 10;

function init() {
  clearInterval(timer);
  feedbackEl.textContent = "";

  let a = getRandomNumber(9);
  let b = getRandomNumber(9);
  const signIndex = getRandomNumber(mathSigns.length - 1);
  const sign = mathSigns[signIndex];

  if (sign === "/") {
    while (a < b || a % b !== 0) {
      a = getRandomNumber(9);
      b = getRandomNumber(9);
    }
  }

  const result = calc(`${a}${sign}${b}`);
  const array = getRandomNumberArray(16, result);
  const readyArray = readyRandomNumbers(array, result);

  questionEl.textContent = `${a} ${sign} ${b} = ?`;
  answersEl.innerHTML = "";

  readyArray.forEach((num) => {
    const btn = document.createElement("button");
    btn.textContent = num;
    btn.onclick = () => {
      if (num === result) {
        elGood.play();
        feedbackEl.textContent = " Good";
        feedbackEl.style.color = "green";
        setTimeout(init, 1000);
      } else {
        elError.play();

        feedbackEl.textContent = " Error";
        feedbackEl.style.color = "red";
      }
    };
    answersEl.appendChild(btn);
  });

  let timeLeft = timeLimit;
  timer = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(timer);
      feedbackEl.textContent = " Vaqt tugadi!";
      feedbackEl.style.color = "orange";
      setTimeout(init, 1000);
    }
  }, 1000);
}

init();
