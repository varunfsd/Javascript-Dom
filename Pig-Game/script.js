'use strict';

// Selecting elements
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const rollDice = document.querySelector('.btn--roll');
const hold = document.querySelector('.btn--hold');
const newGame = document.querySelector('.btn--new');
const finalScore0El = document.getElementById('score--0');
const finalScore1El = document.getElementById('score--1');
const diceEl = document.querySelector('.dice');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

let playing, currentScore, finalScore, currentPlayer, looser;

const initial = function () {
  currentScore = 0;
  currentPlayer = 0;
  finalScore = [0, 0];
  playing = true;
  finalScore0El.textContent = 0;
  finalScore1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;
};

//Initial call
initial();

//Roll dice event handler
rollDice.addEventListener('click', function () {
  if (playing) {
    // 1.Generate a random number
    let randomNumber = Math.trunc(Math.random() * 6) + 1;

    //   2.Display the dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${randomNumber}.png`;

    //   3.Check the random number not eual to 1
    if (randomNumber !== 1) {
      currentScore += randomNumber;
      document.getElementById(`current--${currentPlayer}`).textContent =
        currentScore;
    } else {
      document.getElementById(`current--${currentPlayer}`).textContent = 0;
      currentScore = 0;
      currentPlayer = currentPlayer === 0 ? 1 : 0;
      player0El.classList.toggle('player--active');
      player1El.classList.toggle('player--active');
    }
  }
});

hold.addEventListener('click', function () {
  if (playing) {
    finalScore[currentPlayer] += currentScore;
    document.getElementById(`score--${currentPlayer}`).textContent =
      finalScore[currentPlayer];
    document.getElementById(`current--${currentPlayer}`).textContent = 0;
    currentScore = 0;
    if (finalScore[currentPlayer] >= 10) {
      playing = false;
      diceEl.classList.add('hidden');

      document
        .querySelector(`.player--${currentPlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${currentPlayer}`)
        .classList.remove('player--active');
      looser = currentPlayer === 1 ? 0 : 1;
      document
        .querySelector(`.player--${looser}`)
        .classList.add('player--looser');
    }
  }
});

newGame.addEventListener('click', function () {
  document
    .querySelector(`.player--${currentPlayer}`)
    .classList.remove('player--winner');
  initial();
  document
    .querySelector(`.player--${currentPlayer}`)
    .classList.add('player--active');
  document
    .querySelector(`.player--${looser}`)
    .classList.remove('player--looser');
});
