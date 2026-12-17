import './style.css';
import GameBoard from './classes/GameBoard';
import Game from './classes/Game';

const boardContainer = document.getElementById('game-board');
const scoreElement = document.getElementById('score');
const missesElement = document.getElementById('misses');

const board = new GameBoard(boardContainer);
const game = new Game(board, scoreElement, missesElement);

boardContainer.addEventListener('click', (event) => {
  const cell = event.target.closest('.cell');
  if (cell) {
    game.catchGoblin();
  }
});

game.start();
