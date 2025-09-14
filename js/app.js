import {
  getRandomNumber,
  getRandomNumberArray,
  readyRandomNumbers,
  calc,
} from "./function.js";
import { mathSign } from "./constants.js";

const task = document.querySelector(".task_view");
const answersEl = document.querySelector(".answers");

const timerEl = document.createElement("div");
timerEl.className = "timer";
task.parentElement.appendChild(timerEl);

const scoreEl = document.createElement("div");
scoreEl.className = "score";
task.parentElement.appendChild(scoreEl);

let mainIntervalId = null;
let countdownId = null;
let timer = 7;

let correctCount = 0;
let wrongCount = 0;
let correctAnswer = null;

function init() {
  let a = getRandomNumber(9);
  let b = getRandomNumber(9);
  const signIndex = getRandomNumber(mathSign.length - 1);
  const sign = mathSign[signIndex];

  if (sign === "/") {
    while (b === 0 || a % b !== 0) {
      a = getRandomNumber(9);
      b = getRandomNumber(9);
    }
  }

  correctAnswer = calc(`${a}${sign}${b}`);
  const array = getRandomNumberArray(16, correctAnswer);
  const readyArray = readyRandomNumbers(array, correctAnswer);

  task.textContent = `${a} ${sign} ${b}`;

  answersEl.innerHTML = "";
  readyArray.forEach((num) => {
    const span = document.createElement("span");
    span.className = "answers-box";
    span.textContent = num;

    span.addEventListener("click", () => {
      if (parseInt(span.textContent) === correctAnswer) {
        correctCount++;
      } else {
        wrongCount++;
      }
      updateScore();
      checkGameStatus();
      init();
    });

    answersEl.appendChild(span);
  });

  startCountdown();
}

function startCountdown() {
  if (countdownId) clearInterval(countdownId);

  timer = 7;
  timerEl.textContent = `${timer}s`;

  countdownId = setInterval(() => {
    timer--;
    timerEl.textContent = `${timer}s`;
    if (timer <= 0) {
      clearInterval(countdownId);
      init();
    }
  }, 1000);
}

function start() {
  if (mainIntervalId) clearInterval(mainIntervalId);
  mainIntervalId = setInterval(init, 7000);
}

function updateScore() {
  scoreEl.textContent = `✅ ${correctCount} |  ❌ ${
    wrongCount ? wrongCount : 0
  }`;
}

function checkGameStatus() {
  if (correctCount >= 5) {
    showModal("Tabriklaymiz! Siz yutdingiz!");
    resetGame();
  } else if (wrongCount >= 5) {
    showModal("Afsus! Siz yutqazdingiz!");
    resetGame();
  }
}

function showModal(message) {
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-content">
      <p>${message}</p>
      <button class="close-btn">Yopish</button>
    </div>
  `;
  document.body.appendChild(modal);

  document.querySelector(".close-btn").addEventListener("click", () => {
    modal.remove();
  });
}

function resetGame() {
  correctCount = 0;
  wrongCount = 0;
  updateScore();
}

init();
start();
