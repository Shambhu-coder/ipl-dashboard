// Write your code here
import {Component} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

class TeamCard extends Component {
  render() {
    const {teamDetails} = this.props
    const {name, id, teamImgUrl} = teamDetails
    console.log(id)
    return (
      <li className="team-card-item">
        <Link to={`/team-matches/${id}`} className="teams-card">
          <img src={teamImgUrl} alt={name} className="team-img" />
          <p className="team-name">{name}</p>
        </Link>
      </li>
    )
  }
}

export default TeamCard
