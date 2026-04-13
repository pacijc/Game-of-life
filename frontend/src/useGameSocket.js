// useGameSocket.js — manages the WebSocket connection

import { useEffect, useRef, useState } from "react";

const WS_URL = "ws://localhost:8080";

export function useGameSocket() {
  const [grid, setGrid] = useState(null);
  const [rows, setRows] = useState(0);
  const [cols, setCols] = useState(0);
  const [connected, setConnected] = useState(false);
  const ws = useRef(null);

  useEffect(() => {
    const socket = new WebSocket(WS_URL);
    ws.current = socket;

    socket.onopen = () => setConnected(true);
    socket.onclose = () => setConnected(false);

    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "state") {
        setGrid(msg.grid);
        setRows(msg.rows);
        setCols(msg.cols);
      }
    };

    return () => socket.close(); // cleanup on unmount
  }, []);

  function send(type) {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ type }));
    }
  }

  return { grid, rows, cols, connected, send };
}