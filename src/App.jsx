import Card from './components/Card';
import './App.css';

const fixtures = [
  { id: 1, homeTeam: "Wolverhampton", awayTeam: "Liverpool", date: "Mar 3", time: "8:15 PM GMT", stadium: "Molineux Stadium", channel: "Peacock", link: "https://www.wolves.co.uk/news/features/20260302-preview-wolves-vs-liverpool/" },
  { id: 2, homeTeam: "Liverpool", awayTeam: "Tottenham", date: "Mar 15", time: "4:30 PM GMT", stadium: "Anfield", channel: "NBC", link: "https://www.premierleague.com/en/match/2562190/liverpool-vs-tottenham-hotspur/overview" },
  { id: 3, homeTeam: "Brighton", awayTeam: "Liverpool", date: "Mar 21", time: "12:30 PM GMT", stadium: "Amex Stadium", channel: "Peacock", link: "https://www.premierleague.com/en/match/2562197/brighton-and-hove-albion-vs-liverpool/overview" },
  { id: 4, homeTeam: "Liverpool", awayTeam: "Fulham", date: "Apr 11", time: "2:00 PM GMT", stadium: "Anfield", channel: "NBC", link: "https://www.premierleague.com/en/match/2562210/liverpool-vs-fulham/overview" },
  { id: 5, homeTeam: "Everton", awayTeam: "Liverpool", date: "Apr 18", time: "2:00 PM GMT", stadium: "Goodison Park", channel: "Peacock", link: "https://www.premierleague.com/en/match/2562219/everton-vs-liverpool/overview" },
  { id: 6, homeTeam: "Liverpool", awayTeam: "Crystal Palace", date: "Apr 25", time: "2:00 PM GMT", stadium: "Anfield", channel: "NBC", link: "https://www.premierleague.com/en/match/2562230/liverpool-vs-crystal-palace/overview" },
  { id: 7, homeTeam: "Manchester United", awayTeam: "Liverpool", date: "May 2", time: "2:00 PM GMT", stadium: "Old Trafford", channel: "Peacock", link: "https://www.premierleague.com/en/match/2562242/manchester-united-vs-liverpool/overview" },
  { id: 8, homeTeam: "Liverpool", awayTeam: "Chelsea", date: "May 9", time: "2:00 PM GMT", stadium: "Anfield", channel: "NBC", link: "https://www.premierleague.com/en/match/2562249/liverpool-vs-chelsea/overview" },
  { id: 9, homeTeam: "Aston Villa", awayTeam: "Liverpool", date: "May 17", time: "2:00 PM GMT", stadium: "Villa Park", channel: "Peacock", link: "https://www.premierleague.com/en/match/2562257/aston-villa-vs-liverpool/overview" },
  { id: 10, homeTeam: "Liverpool", awayTeam: "Brentford", date: "May 24", time: "3:00 PM GMT", stadium: "Anfield", channel: "NBC", link: "https://www.premierleague.com/en/match/2562269/liverpool-vs-brentford/overview" },
];

function App() {
  return (
    <div className="app">
      <h1>Liverpool's Upcoming League Fixtures</h1>
      <div className="card-grid">
        {fixtures.map(fixture => (
          <Card
            key={fixture.id}
            homeTeam={fixture.homeTeam}
            awayTeam={fixture.awayTeam}
            date={fixture.date}
            time={fixture.time}
            stadium={fixture.stadium}
            channel={fixture.channel}
            link={fixture.link}
          />
        ))}
      </div>
    </div>
  );
}

export default App;