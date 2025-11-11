"use strict";

const score0EL = document.getElementById("score--0");
const score1EL = document.getElementById("score--1");
const current0EL = document.getElementById("current--0");
const current1EL = document.getElementById("current--1");
const rollDiceBtn = document.querySelector(".btn--roll");
const holdBtn = document.querySelector(".btn--hold");
const newGameBtn = document.querySelector(".btn--new");
const dice = document.querySelector(".dice");
const players = [
  document.querySelector(".player--0"),
  document.querySelector(".player--1"),
];


let scores, currentScore, activePlayer, playing;

function initGame() {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0EL.textContent = 0;
  score1EL.textContent = 0;
  current0EL.textContent = 0;
  current1EL.textContent = 0;

  dice.classList.add("hidden");

  players[0].classList.add("player--active");
  players[1].classList.remove("player--active");

  players[0].classList.remove("player--winner");
  players[1].classList.remove("player--winner");
}

initGame(); 


function switchPlayer() {
  currentScore = 0;
  document.getElementById(`current--${activePlayer}`).textContent = 0;

  players[activePlayer].classList.remove("player--active");
  activePlayer = activePlayer === 0 ? 1 : 0;
  players[activePlayer].classList.add("player--active");
}

rollDiceBtn.addEventListener("click", function () {
  if (!playing) return;

  const diceNumber = Math.trunc(Math.random() * 6) + 1;

  dice.classList.remove("hidden");
  dice.src = `dice-${diceNumber}.png`;

  if (diceNumber !== 1) {
    currentScore += diceNumber;
    document.getElementById(`current--${activePlayer}`).textContent =
      currentScore;
  } else {
    switchPlayer();
  }
});



holdBtn.addEventListener("click", function () {
  if (!playing) return;


  scores[activePlayer] += currentScore;
  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];


  if (scores[activePlayer] >= 100) {
    playing = false;
    dice.classList.add("hidden");
    players[activePlayer].classList.add("player--winner");
    players[activePlayer].classList.remove("player--active");
  } else {
    switchPlayer();
  }
});



newGameBtn.addEventListener("click", initGame);
