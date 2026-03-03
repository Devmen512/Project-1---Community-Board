const Card = ({ homeTeam, awayTeam, date, time, stadium, channel, link }) => {
  return (
    <div className="card">
      <h2>{homeTeam} vs {awayTeam}</h2>
      <p>📅 {date} at {time}</p>
      <p>🏟️ {stadium}</p>
      <p>📺 {channel}</p>
      <a href={link} target="_blank" rel="noreferrer">
        <button>Match Info</button>
      </a>
    </div>
  );
};

export default Card;