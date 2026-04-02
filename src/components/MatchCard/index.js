// Write your code here
import {Component} from 'react'
import './index.css'

class MatchCard extends Component {
  render() {
    const {matchDetails} = this.props
    const {result, competingTeam, competingTeamLogo, matchStatus} = matchDetails

    const statusClass = matchStatus === 'Won' ? 'status-class' : ''
    return (
      <li className="match-card">
        <img
          src={competingTeamLogo}
          alt={`competing team ${competingTeam}`}
          className="match-card-competing-team-logo"
        />
        <p className="competing-team-name">{competingTeam}</p>
        <p className="match-results">{result}</p>
        <p className={`match-status ${statusClass}`}>{matchStatus}</p>
      </li>
    )
  }
}

export default MatchCard
