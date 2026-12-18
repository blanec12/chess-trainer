export type File = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h";
export type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type Color = "white" | "black";

export type Square = `${File}${Rank}`;

export type PieceType =
  "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";

export type Piece = {
  type: PieceType;
  color: Color;
};

export type PiecePlacement = Partial<Record<Square, Piece>>;

export type Position = {
  pieces: PiecePlacement;
  activeColor: Color;
};

export type Move = {
  from: Square;
  to: Square;
};
