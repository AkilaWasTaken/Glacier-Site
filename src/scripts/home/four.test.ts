import assert from "node:assert/strict";
import { test } from "node:test";
import { choose, COLS, empty, full, landing, winning, type Board, type Side } from "./four.ts";

const play = (moves: [number, Side][]): Board => {
  const board = empty();
  for (const [col, side] of moves) board[landing(board, col)] = side;
  return board;
};

test("discs stack and full columns are refused", () => {
  const board = play([0, 0, 0, 0, 0, 0].map((col, i) => [col, i % 2 ? 1 : 2]));
  assert.equal(landing(board, 0), -1);
  assert.equal(landing(board, 1), 5 * COLS + 1);
});

test("finds rows, columns and both diagonals, but not a line that wraps", () => {
  assert.ok(winning(play([[1, 1], [2, 1], [3, 1], [4, 1]])));
  assert.ok(winning(play([[6, 2], [6, 2], [6, 2], [6, 2]])));
  assert.ok(winning(play([[0, 1], [1, 2], [1, 1], [2, 2], [2, 2], [2, 1], [3, 2], [3, 2], [3, 2], [3, 1]])));
  assert.ok(winning(play([[6, 1], [5, 2], [5, 1], [4, 2], [4, 2], [4, 1], [3, 2], [3, 2], [3, 2], [3, 1]])));
  const wrap = empty();
  [5, 6, 7, 8].forEach((cell) => (wrap[cell] = 1));
  assert.equal(winning(wrap), undefined);
});

test("takes a win, blocks a loss, and always finishes a game legally", () => {
  assert.equal(choose(play([[0, 2], [0, 2], [0, 2], [5, 1], [5, 1], [6, 1]])), 0);
  assert.equal(choose(play([[2, 1], [2, 1], [2, 1], [6, 2], [5, 2]])), 2);
  const board = empty();
  for (let turn = 0; !winning(board) && !full(board); turn += 1) {
    const open = [0, 1, 2, 3, 4, 5, 6].filter((col) => landing(board, col) >= 0);
    const col = turn % 2 ? choose(board, 3) : open[(turn * 5) % open.length]!;
    const cell = landing(board, col);
    assert.ok(cell >= 0);
    board[cell] = turn % 2 ? 2 : 1;
  }
});
