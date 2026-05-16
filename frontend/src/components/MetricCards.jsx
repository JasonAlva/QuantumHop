export default function MetricCards({ metrics, statuses }) {
  const activeHops = Object.values(statuses).filter((node) => node.status === "active").length;
  const items = [
    ["Sent", metrics.messagesSent],
    ["Received", metrics.messagesReceived],
    ["Active hops", activeHops],
    ["Blocked", metrics.attacksBlocked],
  ];

  return (
    <section className="metrics">
      {items.map(([label, value]) => (
        <article className="metric" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </section>
  );
}

