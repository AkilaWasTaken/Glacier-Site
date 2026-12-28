export const COLS = 7;
export const ROWS = 6;
export type Board = (0 | 1 | 2)[];
export type Side = 1 | 2;

const LINES: number[][] = [];
for (let r = 0; r < ROWS; r += 1)
  for (let c = 0; c < COLS; c += 1)
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]] as const) {
      const endRow = r + dr * 3;
      const endCol = c + dc * 3;
      if (endRow < ROWS && endCol >= 0 && endCol < COLS) LINES.push([0, 1, 2, 3].map((i) => (r + dr * i) * COLS + c + dc * i));
    }

export const empty = (): Board => Array<0 | 1 | 2>(COLS * ROWS).fill(0);

export function landing(board: Board, col: number): number {
  for (let r = ROWS - 1; r >= 0; r -= 1) if (board[r * COLS + col] === 0) return r * COLS + col;
  return -1;
}

export const winning = (board: Board): number[] | undefined =>
  LINES.find((line) => board[line[0]!] !== 0 && line.every((cell) => board[cell] === board[line[0]!]));

export const full = (board: Board): boolean => board.every((cell) => cell !== 0);

function score(board: Board): number {
  let total = 0;
  for (const line of LINES) {
    let mine = 0;
    let theirs = 0;
    for (const cell of line) {
      if (board[cell] === 2) mine += 1;
      else if (board[cell] === 1) theirs += 1;
    }
    if (theirs === 0) total += mine * mine;
    else if (mine === 0) total -= theirs * theirs;
  }
  return total;
}

const ORDER = [3, 2, 4, 1, 5, 0, 6];

function search(board: Board, side: Side, depth: number, low: number, high: number): number {
  if (winning(board)) return side === 2 ? -1000 - depth : 1000 + depth;
  if (depth === 0 || full(board)) return full(board) ? 0 : score(board);
  let best = side === 2 ? -Infinity : Infinity;
  for (const col of ORDER) {
    const cell = landing(board, col);
    if (cell < 0) continue;
    board[cell] = side;
    const value = search(board, side === 2 ? 1 : 2, depth - 1, low, high);
    board[cell] = 0;
    if (side === 2) low = Math.max(low, (best = Math.max(best, value)));
    else high = Math.min(high, (best = Math.min(best, value)));
    if (low >= high) break;
  }
  return best;
}

export function choose(board: Board, depth = 5): number {
  let best = -Infinity;
  let pick = -1;
  for (const col of ORDER) {
    const cell = landing(board, col);
    if (cell < 0) continue;
    board[cell] = 2;
    const value = search(board, 1, depth - 1, -Infinity, Infinity);
    board[cell] = 0;
    if (value > best) {
      best = value;
      pick = col;
    }
  }
  return pick;
}
