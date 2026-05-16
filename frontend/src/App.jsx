import React, { useEffect, useMemo, useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import { fetchEvents, fetchStatus, resetDemo, sendMessage, summarizeEvents } from "./api/client.js";
import AttackControls from "./components/AttackControls.jsx";
import ErrorRateBar from "./components/ErrorRateBar.jsx";
import HopFlow from "./components/HopFlow.jsx";
import LiveLog from "./components/LiveLog.jsx";
import MetricCards from "./components/MetricCards.jsx";
import NodeSimulation from "./components/NodeSimulation.jsx";

export default function App() {
  const [events, setEvents] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [message, setMessage] = useState("HELLO QKD");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    const [nextEvents, nextStatuses] = await Promise.all([fetchEvents(), fetchStatus()]);
    setEvents(nextEvents);
    setStatuses(nextStatuses);
  }

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 1000);
    return () => clearInterval(interval);
  }, []);

  const metrics = useMemo(() => summarizeEvents(events), [events]);

  async function handleSend(event) {
    event.preventDefault();
    if (!message.trim()) return;
    setBusy(true);
    await sendMessage(message.trim());
    await refresh();
    setBusy(false);
  }

  async function handleReset() {
    setBusy(true);
    await resetDemo();
    await refresh();
    setBusy(false);
  }

  return (
    <main className="shell">
      <section className="topbar">
        <div>
          <p className="eyebrow">BB84 secured route</p>
          <h1>Quantum Multihop Control</h1>
        </div>
        <button className="iconButton" type="button" onClick={handleReset} aria-label="Reset demo">
          <RotateCcw size={18} />
        </button>
      </section>

      <form className="sendRow" onSubmit={handleSend}>
        <input value={message} onChange={(event) => setMessage(event.target.value)} aria-label="Message" />
        <button type="submit" disabled={busy}>
          <Send size={18} />
          Send
        </button>
      </form>

      <MetricCards metrics={metrics} statuses={statuses} />
      <HopFlow statuses={statuses} />
      <div className="split">
        <section>
          <ErrorRateBar value={metrics.latestErrorRate} />
          <AttackControls onChange={refresh} />
        </section>
        <LiveLog events={events} />
      </div>
      <NodeSimulation events={events} />
    </main>
  );
}
