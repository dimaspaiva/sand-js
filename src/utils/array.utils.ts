import P5 from "p5";

export type NavigateCallback = (column: number, row: number, p5?: P5) => void;
export type AfterLoopCallback = () => void;

export function create2dArray(columns: number, rows: number): number[][] {
  const twoDArray = Array.from<number[]>({ length: columns });

  for (let i = 0; i < twoDArray.length; i++) {
    twoDArray[i] = Array.from<number>({ length: rows }).fill(0);
  }

  return twoDArray;
}

export function navigateTrough2dArray(
  twoDArray: number[][],
  callback: NavigateCallback,
  p5?: P5,
  afterLoopCallback?: AfterLoopCallback
): void {
  for (let column = 0; column < twoDArray.length; column++) {
    for (let row = 0; row < twoDArray[column].length; row++) {
      callback(column, row, p5);
    }
  }

  if (afterLoopCallback) {
    afterLoopCallback();
  }
}
