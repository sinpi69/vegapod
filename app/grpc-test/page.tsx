"use client";

import { useEffect, useState } from "react";

export default function GRPCTestPage() {
  const [response, setResponse] = useState<any>(null);
  const [telemetry, setTelemetry] = useState<any>(null);
  const [connected, setConnected] = useState(false);

  async function sendCommand(cmd: string) {
    const res = await fetch("/api/send-command", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ command: cmd }),
    });

    const data = await res.json();
    setResponse(data);
  }

  useEffect(() => {
    const eventSource = new EventSource("/api/telemetry");

    eventSource.onopen = () => {
      setConnected(true);
    };

    eventSource.onmessage = (event) => {
      const parsed = JSON.parse(event.data);
      setTelemetry(parsed);
    };

    eventSource.onerror = () => {
      setConnected(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <div style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>gRPC Integration Test</h1>

      <p>Status: {connected ? "🟢 Connected" : "🔴 Disconnected"}</p>

      <button
        onClick={() => sendCommand("CHECK_VCUs")}
        style={{ padding: 10, marginBottom: 20 }}
      >
        CHECK VCUs
      </button>

      <h3>Command Response</h3>
      <pre>{JSON.stringify(response, null, 2)}</pre>

      <h3>Live Telemetry</h3>
      <pre>{JSON.stringify(telemetry, null, 2)}</pre>
    </div>
  );
}