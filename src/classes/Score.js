export default class Score {
  constructor() {
    this.points = 0;
    this.misses = 0;
  }

  addPoint() {
    this.points += 1;
  }

  addMiss() {
    this.misses += 1;
  }

  getPoints() {
    return this.points;
  }

  getMisses() {
    return this.misses;
  }
}
