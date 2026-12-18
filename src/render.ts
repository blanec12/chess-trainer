import type { Color, Square, Position, Move } from "./types";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = [1, 2, 3, 4, 5, 6, 7, 8];

export function renderBoard(orientation: Color): void {
  const board = document.querySelector("#board")!;

  const displayFiles = orientation === "white" ? files : [...files].reverse();
  const displayRanks = orientation === "white" ? [...ranks].reverse() : ranks;

  for (const [row, rank] of displayRanks.entries()) {
    for (const [col, file] of displayFiles.entries()) {
      const square = document.createElement("div");
      const squareColor = (row + col) % 2 === 0 ? "light" : "dark";
      square.classList.add("square");
      square.classList.add(squareColor);
      square.dataset.square = `${file}${rank}`;
      board.appendChild(square);
    }
  }
}

export function renderPieces(position: Position): void {
  const squares = document.querySelectorAll<HTMLElement>("#board .square");

  squares.forEach((square) => {
    const coordinate = square.dataset.square as Square;
    const piece = position.pieces[coordinate];

    square.querySelector(".piece")?.remove();

    // Position said there is a piece on this square so render it.
    if (piece) {
      const pieceElement = document.createElement("img");
      pieceElement.src = `/pieces/${piece.color}-${piece.type}.svg`;
      pieceElement.alt = `${piece.color}-${piece.type}`;
      pieceElement.classList.add("piece");
      square.appendChild(pieceElement);
    }
  });
}

export function renderSelection(selectedSquare: Square | null): void {
  const squares = document.querySelectorAll<HTMLElement>("#board .square");

  squares.forEach((square) => {
    square.classList.toggle(
      "selected",
      square.dataset.square === selectedSquare,
    );
  });
}

export function renderMoveHints(moves: Move[]): void {
  const squares = document.querySelectorAll<HTMLElement>("#board .square");

  squares.forEach((square) => {
    const coordinate = square.dataset.square as Square;
    const isDestination = moves.some((move) => move.to === coordinate);

    square.classList.toggle("move-hint", isDestination);
  });
}
