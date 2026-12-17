import Score from './Score';
import Goblin from './Goblin';

export default class Game {
  constructor(board, scoreElement, missesElement) {
    this.board = board;
    this.scoreElement = scoreElement;
    this.missesElement = missesElement;
    this.score = new Score();
    this.goblin = new Goblin();
    this.currentCell = null;
    this.intervalId = null;
    this.isRunning = false;
  }

  start() {
    this.isRunning = true;
    this.nextTurn();
    this.intervalId = setInterval(() => {
      this.nextTurn();
    }, 1000);
  }

  nextTurn() {
    if (!this.isRunning) return;

    // Если гоблин был в ячейке и его не поймали — это промах
    if (this.currentCell && this.goblin.element.parentNode === this.currentCell) {
      this.score.addMiss();
      this.updateMisses();
      this.goblin.remove();
      this.currentCell = null;
    }

    if (this.score.getMisses() >= 5) {
      this.endGame();
      return;
    }

    // Выбираем случайную ячейку, отличную от предыдущей
    const cells = this.board.getCells();
    let newCell;
    do {
      newCell = cells[Math.floor(Math.random() * cells.length)];
    } while (newCell === this.currentCell);

    this.currentCell = newCell;
    this.goblin.moveTo(newCell);
  }

  catchGoblin() {
    if (!this.isRunning) return;
    if (!this.currentCell || this.goblin.element.parentNode !== this.currentCell) return;

    this.score.addPoint();
    this.updateScore();
    this.goblin.remove();
    this.currentCell = null;
  }

  updateScore() {
    this.scoreElement.textContent = `Очки: ${this.score.getPoints()}`;
  }

  updateMisses() {
    this.missesElement.textContent = `Промахи: ${this.score.getMisses()}`;
  }

  endGame() {
    this.isRunning = false;
    clearInterval(this.intervalId);
    this.goblin.remove();
    this.currentCell = null;
    this.missesElement.textContent = `Игра окончена! Очки: ${this.score.getPoints()}`;
  }
}
