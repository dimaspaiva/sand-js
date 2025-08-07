import P5 from "p5";
import { create2dArray, navigateTrough2dArray } from "./utils/array.utils";

const GRAIN_SIZE = 10;

let grid: number[][], nextGrid: number[][];
let columns: number, rows: number;

function drawSquare(column: number, row: number, p?: P5): void {
  if (!p) {
    throw new Error("Missing p5");
  }

  p.stroke(255);
  p.fill(grid[column][row] * 255);
  const x = column * GRAIN_SIZE;
  const y = row * GRAIN_SIZE;
  p.square(x, y, GRAIN_SIZE);
}

function addGrain(p: P5) {
  let column = p.floor(p.mouseX / GRAIN_SIZE);
  let row = p.floor(p.mouseY / GRAIN_SIZE);

  grid[column][row] = 1;
}

function animateGrain(column: number, row: number, p?: P5): void {
  if (!p) {
    throw new Error("Missing P5!");
  }

  if (grid[column][row] === 1) {
    const bellow = grid[column][row + 1];
    const bellowRight = grid[column + 1][row + 1];
    const bellowLeft = grid[column - 1][row + 1];

    if (bellow === 0) {
      nextGrid[column][row] = 0;
      nextGrid[column][row + 1] = 1;
    } else if (bellowLeft === 0) {
      nextGrid[column][row] = 0;
      nextGrid[column - 1][row + 1] = 1;
    } else if (bellowRight === 0) {
      nextGrid[column][row] = 0;
      nextGrid[column + 1][row + 1] = 1;
    } else {
      nextGrid[column][row] = 1;
    }
  }
}

function setGridAsNextGrid() {
  grid = nextGrid;
}

const sketch = (p: P5) => {
  p.setup = () => {
    p.createCanvas(400, 400);
    columns = p.width / GRAIN_SIZE;
    rows = p.width / GRAIN_SIZE;
    grid = create2dArray(columns, rows);
    grid[10][10] = 1;
  };

  p.draw = () => {
    p.background(220);
    nextGrid = create2dArray(columns, rows);
    navigateTrough2dArray(grid, drawSquare, p);
    navigateTrough2dArray(grid, animateGrain, p, setGridAsNextGrid);
  };

  p.mousePressed = () => {
    addGrain(p);
  };
};

new P5(sketch);
