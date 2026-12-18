import "./style.css";
import type { Position, Square } from "./types";
import {
  renderBoard,
  renderPieces,
  renderSelection,
  renderMoveHints,
} from "./render";
import { bindBoardEvents } from "./boardEvents";
import { generateMoves, makeMove } from "./moves";

let selectedSquare: Square | null = null;

const position: Position = {
  pieces: {
    a1: { type: "rook", color: "white" },
    b1: { type: "knight", color: "white" },
    c1: { type: "bishop", color: "white" },
    d1: { type: "queen", color: "white" },
    e1: { type: "king", color: "white" },
    f1: { type: "bishop", color: "white" },
    g1: { type: "knight", color: "white" },
    h1: { type: "rook", color: "white" },
    a2: { type: "pawn", color: "white" },
    b2: { type: "pawn", color: "white" },
    c2: { type: "pawn", color: "white" },
    d2: { type: "pawn", color: "white" },
    e2: { type: "pawn", color: "white" },
    f2: { type: "pawn", color: "white" },
    g2: { type: "pawn", color: "white" },
    h2: { type: "pawn", color: "white" },
    a7: { type: "pawn", color: "black" },
    b7: { type: "pawn", color: "black" },
    c7: { type: "pawn", color: "black" },
    d7: { type: "pawn", color: "black" },
    e7: { type: "pawn", color: "black" },
    f7: { type: "pawn", color: "black" },
    g7: { type: "pawn", color: "black" },
    h7: { type: "pawn", color: "black" },
    a8: { type: "rook", color: "black" },
    b8: { type: "knight", color: "black" },
    c8: { type: "bishop", color: "black" },
    d8: { type: "queen", color: "black" },
    e8: { type: "king", color: "black" },
    f8: { type: "bishop", color: "black" },
    g8: { type: "knight", color: "black" },
    h8: { type: "rook", color: "black" },
  },
  activeColor: "white",
};

renderBoard(position.activeColor);

renderPieces(position);

bindBoardEvents((square) => {
  const piece = position.pieces[square];

  if (selectedSquare === square) {
    selectedSquare = null;
  } else if (piece?.color === position.activeColor) {
    selectedSquare = square;
  } else if (selectedSquare != null) {
    const move = {
      from: selectedSquare,
      to: square,
    };

    if (makeMove(position, move)) {
      selectedSquare = null;
      renderPieces(position);
    }
  }

  renderSelection(selectedSquare);

  const moves = selectedSquare ? generateMoves(position, selectedSquare) : [];

  renderMoveHints(moves);
});
