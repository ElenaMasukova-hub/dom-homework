import goblinImg from '../pic/goblin.png';

export default class Goblin {
  constructor() {
    this.element = document.createElement('img');
    this.element.src = goblinImg;
    this.element.alt = 'Goblin';
    this.element.classList.add('goblin');
  }

  moveTo(cell) {
    cell.appendChild(this.element);
  }

  remove() {
    if (this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
  }
}
