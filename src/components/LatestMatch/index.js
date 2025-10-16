// Write your code here
import './index.css'

const LatestMatch = props => {
  console.log('latest match')
  console.log(props)
  const {latestMatchData} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchData

  return (
    <div className="latest-match-container">
      <div className="date-venue-container">
        <p className="latest-heading">{competingTeam}</p>
        <p className="description">{date}</p>
        <p className="description">{venue}</p>
        <p className="description">{result}</p>
      </div>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="team-logo"
      />
      <div className="match-details">
        <p className="latest-heading">First Innings</p>
        <p className="description">{firstInnings}</p>
        <p className="latest-heading">Second Innings</p>
        <p className="description">{secondInnings}</p>
        <p className="latest-heading"> Man of the Match</p>
        <p className="description">{manOfTheMatch}</p>
        <p className="latest-heading">Umpires</p>
        <p className="description">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
