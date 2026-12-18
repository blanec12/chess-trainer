import type { Move, Position, Square } from "./types";
import { offsetSquare } from "./square";

type Direction = [fileOffset: number, rankOffset: number];

const rookDirections: Direction[] = [
  [0, 1], // Up
  [0, -1], // Down
  [-1, 0], // Left
  [1, 0], // Right
];

const bishopDirections: Direction[] = [
  [-1, 1], // Up-left
  [1, 1], // Up-right
  [-1, -1], // Down-left
  [-1, 1], // Down-right
];

const queenDirections: Direction[] = [...rookDirections, ...bishopDirections];

const knightDirections: Direction[] = [
  [-1, 2],
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
];

const kingDirections: Direction[] = queenDirections;

export function makeMove(position: Position, move: Move): boolean {
  const piece = position.pieces[move.from];

  if (!piece) return false;

  const moves = generateMoves(position, move.from);

  if (!moves.some((candidate) => candidate.to === move.to)) {
    return false;
  }

  position.pieces[move.to] = piece;
  delete position.pieces[move.from];

  position.activeColor = position.activeColor === "white" ? "black" : "white";

  return true;
}

function generateSlidingMoves(
  position: Position,
  from: Square,
  directions: Direction[],
): Move[] {
  const moves: Move[] = [];
  const piece = position.pieces[from];

  if (!piece) return moves;

  for (const [fileOffset, rankOffset] of directions) {
    let to = offsetSquare(from, fileOffset, rankOffset);

    while (to != null) {
      const target = position.pieces[to];

      if (target?.color === piece.color) break;

      moves.push({ from, to });

      if (target) break;

      to = offsetSquare(to, fileOffset, rankOffset);
    }
  }
  return moves;
}

function generateNonSlidingMoves(
  position: Position,
  from: Square,
  directions: Direction[],
): Move[] {
  const moves: Move[] = [];
  const piece = position.pieces[from];

  if (!piece) return moves;

  for (const [fileOffset, rankOffset] of directions) {
    const to = offsetSquare(from, fileOffset, rankOffset);

    if (to == null) continue;

    const target = position.pieces[to];

    if (target?.color === piece.color) continue;

    moves.push({ from, to });
  }

  return moves;
}

function generateRookMoves(position: Position, from: Square): Move[] {
  return generateSlidingMoves(position, from, rookDirections);
}

function generateBishopMoves(position: Position, from: Square): Move[] {
  return generateSlidingMoves(position, from, bishopDirections);
}

function generateQueenMoves(position: Position, from: Square): Move[] {
  return generateSlidingMoves(position, from, queenDirections);
}

function generateKnightMoves(position: Position, from: Square): Move[] {
  return generateNonSlidingMoves(position, from, knightDirections);
}

function generateKingMoves(position: Position, from: Square): Move[] {
  return generateNonSlidingMoves(position, from, kingDirections);
}

function generatePawnMoves(position: Position, from: Square): Move[] {
  const moves: Move[] = [];
  const piece = position.pieces[from];

  if (!piece) return moves;

  const direction = piece.color === "white" ? 1 : -1;
  const startingRank = piece.color === "white" ? 2 : 7;
  const currentRank = Number(from[1]);

  const oneAhead = offsetSquare(from, 0, direction);

  if (oneAhead && !position.pieces[oneAhead]) {
    moves.push({ from, to: oneAhead });

    if (currentRank === startingRank) {
      const twoAhead = offsetSquare(from, 0, direction * 2);

      if (twoAhead && !position.pieces[twoAhead]) {
        moves.push({ from, to: twoAhead });
      }
    }
  }

  for (const fileOffset of [-1, 1]) {
    const to = offsetSquare(from, fileOffset, direction);

    if (to === null) continue;

    const target = position.pieces[to];

    if (target && target.color !== piece.color) {
      moves.push({ from, to });
    }
  }

  return moves;
}

export function generateMoves(position: Position, from: Square): Move[] {
  const piece = position.pieces[from];

  if (!piece || piece.color !== position.activeColor) return [];

  switch (piece.type) {
    case "pawn":
      return generatePawnMoves(position, from);
    case "knight":
      return generateKnightMoves(position, from);
    case "bishop":
      return generateBishopMoves(position, from);
    case "rook":
      return generateRookMoves(position, from);
    case "queen":
      return generateQueenMoves(position, from);
    case "king":
      return generateKingMoves(position, from);
  }
}
