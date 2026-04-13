// GameCanvas.jsx — draws the grid onto an HTML <canvas>

import { useEffect, useRef } from "react";

const CELL_SIZE = 12;
const ALIVE_COLOR = "#00ff88";
const DEAD_COLOR = "#111111";

export default function GameCanvas({ grid, rows, cols }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!grid || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = cols * CELL_SIZE;
    canvas.height = rows * CELL_SIZE;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = grid[r][c] === 1 ? ALIVE_COLOR : DEAD_COLOR;
        ctx.fillRect(
          c * CELL_SIZE,
          r * CELL_SIZE,
          CELL_SIZE - 1, // 1px gap between cells
          CELL_SIZE - 1
        );
      }
    }
  }, [grid]);

  return <canvas ref={canvasRef} style={{ border: "1px solid #333" }} />;
}