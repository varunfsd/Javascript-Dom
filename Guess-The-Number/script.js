'use strict';
let randomNumber = Math.trunc(Math.random() * 20) + 1;
let highScore = 0;
let score = 20;
function displaymessage(message) {
  document.querySelector('.message').textContent = message;
}
function displayColor(color) {
  document.querySelector('body').style.backgroundColor = color;
}
document.querySelector('.check').addEventListener('click', function () {
  let guessednumber = Number(document.querySelector('.guess').value);
  if (!guessednumber) {
    displaymessage('No Number');
  } else if (guessednumber === randomNumber) {
    displaymessage('Correct Answer..');
    displayColor('green');
    document.querySelector('.number').textContent = randomNumber;
    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }
  } else {
    if (score > 1) {
      if (guessednumber !== randomNumber) {
        console.log(guessednumber);
        displaymessage(
          guessednumber > randomNumber ? 'Too high...' : 'Too low...'
        );
        score--;
        document.querySelector('.score').textContent = score;
      }
    } else {
      displaymessage('You lost the game');
      displayColor('red');
      document.querySelector('.score').textContent = 0;
    }
  }
});
document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  document.querySelector('.score').textContent = score;
  randomNumber = Math.trunc(Math.random() * 20) + 1;
  displaymessage('Start Guessing...');
  displayColor('#222');
  document.querySelector('.guess').value = '';
  document.querySelector('.number').textContent = '?';
});
