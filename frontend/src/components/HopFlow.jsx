const route = ["sender", "node1", "node2", "node3", "receiver"];

export default function HopFlow({ statuses }) {
  return (
    <section className="panel">
      <div className="panelHeader">
        <h2>Route</h2>
      </div>
      <div className="hopFlow">
        {route.map((node, index) => (
          <div className="hopGroup" key={node}>
            <div className={`hop ${statuses[node]?.status || "active"}`}>
              <span>{node}</span>
              <small>{statuses[node]?.nextHop || "end"}</small>
            </div>
            {index < route.length - 1 && <div className="connector" />}
          </div>
        ))}
      </div>
    </section>
  );
}

