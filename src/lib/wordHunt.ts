export interface WordPlacement {
  word: string;
  cells: string[]; // "r,c" keys
}

export interface WordHuntBoard {
  size: number;
  grid: string[][];
  placements: WordPlacement[];
}

const DIRECTIONS: [number, number][] = [
  [0, 1], // right
  [1, 0], // down
  [1, 1], // diagonal down-right
];

export function buildWordHuntBoard(rawWords: string[], seedText: string, size = 8): WordHuntBoard {
  const cleanWords = rawWords
    .map((w) => w.toUpperCase().replace(/[^A-Z]/g, ''))
    .filter((w) => w.length >= 3 && w.length <= size)
    .slice(0, 5);

  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const placements: WordPlacement[] = [];

  // Simple deterministic PRNG from topic title
  let seed = 0;
  for (let i = 0; i < seedText.length; i++) {
    seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
  }
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (const word of cleanWords) {
    let placed = false;
    for (let attempt = 0; attempt < 120 && !placed; attempt++) {
      const [dr, dc] = DIRECTIONS[Math.floor(nextRand() * DIRECTIONS.length)];
      const r0 = Math.floor(nextRand() * size);
      const c0 = Math.floor(nextRand() * size);
      const rEnd = r0 + dr * (word.length - 1);
      const cEnd = c0 + dc * (word.length - 1);
      if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;

      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const ch = grid[r0 + dr * i][c0 + dc * i];
        if (ch !== '' && ch !== word[i]) {
          fits = false;
          break;
        }
      }
      if (!fits) continue;

      const cells: string[] = [];
      for (let i = 0; i < word.length; i++) {
        const rr = r0 + dr * i;
        const cc = c0 + dc * i;
        grid[rr][cc] = word[i];
        cells.push(`${rr},${cc}`);
      }
      placements.push({ word, cells });
      placed = true;
    }

    // Fallback scan horizontally so word is guaranteed on board
    if (!placed) {
      outer: for (let r = 0; r < size; r++) {
        for (let c = 0; c <= size - word.length; c++) {
          let fits = true;
          for (let i = 0; i < word.length; i++) {
            const ch = grid[r][c + i];
            if (ch !== '' && ch !== word[i]) {
              fits = false;
              break;
            }
          }
          if (fits) {
            const cells: string[] = [];
            for (let i = 0; i < word.length; i++) {
              grid[r][c + i] = word[i];
              cells.push(`${r},${c + i}`);
            }
            placements.push({ word, cells });
            break outer;
          }
        }
      }
    }
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) {
        grid[r][c] = alphabet[Math.floor(nextRand() * alphabet.length)];
      }
    }
  }

  return { size, grid, placements };
}
