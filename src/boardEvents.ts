import type { Square } from "./types";

export function bindBoardEvents(onSquareClick: (square: Square) => void): void {
  const board = document.querySelector("#board")!;

  board.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const square = event.target.closest<HTMLElement>(".square");
    if (!square) return;

    const coordinate = square.dataset.square as Square;

    onSquareClick(coordinate);
  });
}
