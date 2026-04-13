// App.jsx — root component

import GameCanvas from "./GameCanvas";
import { useGameSocket } from "./useGameSocket";

export default function App() {
  const { grid, rows, cols, connected, send } = useGameSocket();

  return (
    <div style={{ fontFamily: "monospace", padding: "24px", background: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      <h1 style={{ marginBottom: "16px" }}>Conway's Game of Life</h1>

      <p style={{ marginBottom: "16px", color: connected ? "#00ff88" : "#ff4444" }}>
        {connected ? "● Connected" : "○ Disconnected"}
      </p>

      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        <button onClick={() => send("play")}>▶ Play</button>
        <button onClick={() => send("pause")}>⏸ Pause</button>
        <button onClick={() => send("step")}>⏭ Step</button>
        <button onClick={() => send("reset")}>↺ Reset</button>
      </div>

      {grid
        ? <GameCanvas grid={grid} rows={rows} cols={cols} />
        : <p>Waiting for server...</p>
      }
    </div>
  );
}