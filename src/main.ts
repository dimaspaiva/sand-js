import P5 from "p5";
import { create2dArray, navigateTrough2dArray } from "./utils/array.utils";

const GRAIN_SIZE = 5;
const WIDTH = 600;
const HEIGHT = 800;

let grid: number[][], nextGrid: number[][];
let columns: number,
  rows: number,
  hueValue = 0,
  sumHue = 1;

function drawSquare(column: number, row: number, p?: P5): void {
  if (!p) {
    throw new Error("Missing p5");
  }

  if (grid[column][row]) {
    p.noStroke();
    p.colorMode("hsb", 360, 255, 255);
    p.fill(grid[column][row], 200, 255);
    const x = column * GRAIN_SIZE;
    const y = row * GRAIN_SIZE;
    p.square(x, y, GRAIN_SIZE);
  }
}

function addGrain(p: P5) {
  let column = p.floor(p.mouseX / GRAIN_SIZE);
  let row = p.floor(p.mouseY / GRAIN_SIZE);

  console.log(column, row);
  if (column > columns || column < -1 || row > rows || row < -1) {
    return;
  }

  grid[column][row] = hueValue;
  hueValue += sumHue / 2;
  if (hueValue === 255 || hueValue === 0) {
    sumHue *= -1;
  }
}

function animateGrain(column: number, row: number, p?: P5): void {
  if (!p) {
    throw new Error("Missing P5!");
  }

  if (grid[column][row] > 0) {
    const bellow = grid[column][row + 1];
    const direction = p.random([-1, 1]);
    let bellowA: number | undefined, bellowB: number | undefined;

    if (column + direction < columns && column + direction > 0) {
      bellowA = grid[column + direction][row + 1];
    }
    if (column - direction < columns && column - direction > 0) {
      bellowB = grid[column - direction][row + 1];
    }

    if (bellow === 0) {
      console.log(grid[column][row]);
      nextGrid[column][row + 1] = grid[column][row];
    } else if (bellowA === 0 && column + direction < 0) {
      nextGrid[column + direction][row + 1] = grid[column][row];
    } else if (bellowB === 0) {
      nextGrid[column - direction][row + 1] = grid[column][row];
    } else {
      nextGrid[column][row] = grid[column][row];
    }
  }
}

function setGridAsNextGrid() {
  grid = nextGrid;
}

const sketch = (p: P5) => {
  p.setup = () => {
    p.createCanvas(WIDTH, HEIGHT);
    columns = p.width / GRAIN_SIZE;
    rows = p.height / GRAIN_SIZE;
    grid = create2dArray(columns, rows);
    console.log(grid);
  };

  p.draw = () => {
    p.background(0);
    nextGrid = create2dArray(columns, rows);
    navigateTrough2dArray(grid, drawSquare, p);
    navigateTrough2dArray(grid, animateGrain, p, setGridAsNextGrid);
  };

  p.mouseDragged = () => {
    addGrain(p);
  };
};

new P5(sketch);
