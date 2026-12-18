import type { Square } from "./types";

const files = "abcdefgh";

export function offsetSquare(
  square: Square,
  fileOffset: number,
  rankOffset: number,
): Square | null {
  const file = files.indexOf(square[0]) + fileOffset;
  const rank = Number(square[1]) + rankOffset;

  if (file < 0 || file > 7 || rank < 1 || rank > 8) {
    return null;
  }

  return `${files[file]}${rank}` as Square;
}
