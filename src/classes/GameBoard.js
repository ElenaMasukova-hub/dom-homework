export default class GameBoard {
  constructor(container) {
    this.container = container;
    this.cells = [];
    this.createBoard();
  }

  createBoard() {
    for (let i = 0; i < 16; i += 1) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      this.container.appendChild(cell);
      this.cells.push(cell);
    }
  }

  getCells() {
    return this.cells;
  }
}
