import './style.css';
import goblinImg from './pic/goblin.png';

const board = document.getElementById('game-board');
const cells = [];
let currentPosition = null;

// Создаем поле 4x4
for (let i = 0; i < 16; i++) {
  const cell = document.createElement('div');
  cell.classList.add('cell');
  board.appendChild(cell);
  cells.push(cell);
}

// Функция для получения случайной позиции (кроме текущей)
function getRandomPosition() {
  let newPosition = Math.floor(Math.random() * 16);
  while (newPosition === currentPosition) {
    newPosition = Math.floor(Math.random() * 16);
  }
  return newPosition;
}

// Создаем персонажа
const goblin = document.createElement('img');
goblin.src = goblinImg;
goblin.alt = 'Goblin';

// Ставим гоблина в случайную позицию при загрузке
currentPosition = getRandomPosition();
cells[currentPosition].appendChild(goblin);

// Перемещение каждые 1.5 секунды
setInterval(() => {
  const newPosition = getRandomPosition();
  // Важно: используем appendChild
  cells[newPosition].appendChild(goblin);
  currentPosition = newPosition;
}, 1500);
