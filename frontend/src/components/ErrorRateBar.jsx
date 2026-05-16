export default function ErrorRateBar({ value }) {
  const percent = Math.round(value * 100);
  return (
    <section className="panel">
      <div className="panelHeader">
        <h2>Error Rate</h2>
        <strong>{percent}%</strong>
      </div>
      <div className="barTrack">
        <div className="barFill" style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>
    </section>
  );
}

