export default function LiveLog({ events }) {
  return (
    <section className="panel logPanel">
      <div className="panelHeader">
        <h2>Live Log</h2>
      </div>
      <div className="logList">
        {[...events].reverse().map((event, index) => (
          <article className={`logItem ${event.status}`} key={`${event.time}-${index}`}>
            <span>{event.source}</span>
            <p>{event.message}</p>
            <time>{new Date(event.time).toLocaleTimeString()}</time>
          </article>
        ))}
      </div>
    </section>
  );
}

