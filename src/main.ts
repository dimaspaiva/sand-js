import P5 from "p5";
import { create2dArray, navigateTrough2dArray } from "./utils/array.utils";

const GRAIN_SIZE = 10;

let grid: number[][];
let cols: number, rows: number;

function setItemAsZero(column: number, row: number): void {
  grid[column][row] = 0;
}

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

const sketch = (p: P5) => {
  p.setup = () => {
    p.createCanvas(400, 400);
    cols = p.width / GRAIN_SIZE;
    rows = p.width / GRAIN_SIZE;
    grid = create2dArray(cols, rows);
    navigateTrough2dArray(grid, setItemAsZero);
    console.log(grid);
  };

  p.draw = () => {
    p.background(220);
    navigateTrough2dArray(grid, drawSquare, p);
  };
};

new P5(sketch);
