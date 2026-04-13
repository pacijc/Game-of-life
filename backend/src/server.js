// server.js — WebSocket server

const { WebSocketServer } = require("ws");
const { createRandomGrid, nextGeneration, ROWS, COLS } = require("./game");

const PORT = 8080;
const TICK_MS = 100; // one generation every 100ms

const wss = new WebSocketServer({ port: PORT });
console.log(`WebSocket server running on ws://localhost:${PORT}`);

wss.on("connection", (ws) => {
  console.log("Client connected");

  let grid = createRandomGrid();
  let running = false;
  let interval = null;

  // Send current grid state to this client
  function sendState() {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify({ type: "state", grid, rows: ROWS, cols: COLS }));
    }
  }

  function startLoop() {
    if (interval) return;
    interval = setInterval(() => {
      grid = nextGeneration(grid);
      sendState();
    }, TICK_MS);
  }

  function stopLoop() {
    clearInterval(interval);
    interval = null;
  }

  // Send initial state on connect
  sendState();

  // Handle commands from the browser
  ws.on("message", (data) => {
    const msg = JSON.parse(data);
    if (msg.type === "play") { running = true; startLoop(); }
    else if (msg.type === "pause") { running = false; stopLoop(); }
    else if (msg.type === "reset") { grid = createRandomGrid(); stopLoop(); running = false; sendState(); }
    else if (msg.type === "step") { grid = nextGeneration(grid); sendState(); }
  });

  ws.on("close", () => {
    stopLoop();
    console.log("Client disconnected");
  });
});