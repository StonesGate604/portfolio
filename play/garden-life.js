// Life Garden: the cells and the grid
class Cell {
  constructor(x, y, s, alive = false) {
    this.x = x; this.y = y; this.s = s;
    this.alive = alive;
    this.age = 0;
    this.fType = random([1, 2, 3]);
  }

  setAlive(v) {
    if (v && !this.alive) this.age = 0;   // born
    if (!v && this.alive) this.age = -1;  // just died
    if (!v && !this.alive) this.age = 0;
    this.alive = v;
  }

  draw() {
    const { s, age } = this, x = this.x * s, y = this.y * s;
    if (age == -1) {
      // a small cross
      rectMode(CENTER);
      push();
      translate(x, y);
      rotate(PI / 4);
      fill(20);
      rect(0, 0, 2, 10);
      rect(0, 0, 10, 2);
      pop();
    } else if (age >= 1 && age <= s) {
      // growing
      fill(98, 69, 49);
      circle(x, y, constrain(age, 12, s));
      fill(240);
      circle(x, y, constrain(age, 10, s) - 2);
      fill(98, 69, 49);
      circle(x, y, constrain(age, 10, s) - 4);
    } else if (age > s) {
      push();
      translate(x, y);
      this.bloom(s);
      pop();
    }
  }

  bloom(s) {
    if (this.fType == 1) {
      noStroke();
      fill(341, 80, 100);
      for (let i = 0; i < 7; i++) {
        push();
        rotate((i * PI) / 7);
        ellipse(0, 0, 5, s);
        pop();
      }
      fill(50, 100, 100);
      ellipse(0, 0, s / 2 - 2, s / 2 - 2);
    } else if (this.fType == 2) {
      stroke(221, 77, 100);
      strokeWeight(1);
      for (let i = 0; i < 18; i++) {
        rotate(TWO_PI / 18);
        line(0, 0, s / 2, 0);
      }
      noStroke();
      fill(98, 28, 100);
      ellipse(0, 0, s / 3);
    } else {
      rectMode(CENTER);
      fill(40, 100, 100);
      rect(-s / 4, s / 4, s / 2 - 2);
      rect(s / 4, -s / 4, s / 2 - 2);
      rect(-s / 4, -s / 4, s / 2 - 2);
      rect(s / 4, s / 4, s / 2 - 2);
      rotate(PI / 4);
      fill(22, 100, 100);
      rect(0, 0, s / 2 + 1);
    }
  }
}

class Grid {
  constructor(cols, rows, s, wrapEdges = true) {
    this.cols = cols; this.rows = rows; this.s = s;
    this.wrapEdges = wrapEdges;
    this.cells = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => new Cell(x, y, s)));
    this.buffer = Array.from({ length: rows }, () => Array(cols).fill(false)); // the next generation
  }

  countNeighbors(x, y) {
    let n = 0;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        if (i === 0 && j === 0) continue;
        let cx = x + i, cy = y + j;
        // beyond an edge the field continues on the other side
        if (this.wrapEdges) {
          cx = (cx + this.cols) % this.cols;
          cy = (cy + this.rows) % this.rows;
          if (this.cells[cy][cx].alive) n++;
        } else if (this.cells[cy]?.[cx]?.alive) n++;
      }
    }
    return n;
  }

  step() {
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const n = this.countNeighbors(x, y);
        this.buffer[y][x] = n === 3 || (this.cells[y][x].alive && n === 2);
      }
    }
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const c = this.cells[y][x];
        c.setAlive(this.buffer[y][x]);
        if (c.alive) c.age = min(c.age + 0.3, this.s + 1);
      }
    }
  }

  draw() { for (const row of this.cells) for (const c of row) c.draw(); }
  randomize(p = 0.25) { for (const row of this.cells) for (const c of row) c.setAlive(random() < p); }
}
