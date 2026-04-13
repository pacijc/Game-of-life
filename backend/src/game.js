// game.js — Pure Conway's Game of Life logic

const ROWS = 50;
const COLS = 50;

function createEmptyGrid() {
  return Array.from({ length: ROWS }, () => new Array(COLS).fill(0));
}

function createRandomGrid() {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => (Math.random() > 0.7 ? 1 : 0))
  );
}

function countNeighbors(grid, row, col) {
  let count = 0;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const r = (row + dr + ROWS) % ROWS; // wrap edges
      const c = (col + dc + COLS) % COLS;
      count += grid[r][c];
    }
  }
  return count;
}

function nextGeneration(grid) {
  return grid.map((row, r) =>
    row.map((cell, c) => {
      const neighbors = countNeighbors(grid, r, c);
      if (cell === 1) return neighbors === 2 || neighbors === 3 ? 1 : 0;
      else return neighbors === 3 ? 1 : 0;
    })
  );
}

module.exports = { createEmptyGrid, createRandomGrid, nextGeneration, ROWS, COLS };