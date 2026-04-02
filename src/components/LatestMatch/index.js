// Write your code here
import {Component} from 'react'
import './index.css'

class LatestMatch extends Component {
  render() {
    const {latestMatchDetails} = this.props
    const {
      umpires,
      result,
      manOfTheMatch,
      id,
      date,
      venue,
      competingTeam,
      competingTeamLogo,
      firstInnings,
      secondInnings,
      matchStatus,
    } = latestMatchDetails

    return (
      <div className="latest-match-container">
        <div className="sides">
          <p className="competing-team-name">{competingTeam}</p>
          <p className="match-date">{date}</p>
          <p className="venue-result">{venue}</p>
          <p className="venue-result">{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="competing-team-logo"
        />
        <div className="sides">
          <p className="venue-result">First Innings</p>
          <p className="venue-result">{firstInnings}</p>
          <p className="venue-result">Second Innings</p>
          <p className="venue-result">{secondInnings}</p>
          <p className="match-date">Man Of The Match</p>
          <p className="venue-result">{manOfTheMatch}</p>
          <p className="match-date">Umpires</p>
          <p className="venue-result">{umpires}</p>
        </div>
      </div>
    )
  }
}

export default LatestMatch
