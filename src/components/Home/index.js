// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {iplTeamsList: [], isLoading: true}

  componentDidMount = () => {
    this.fetchTeamDetails()
  }

  fetchTeamDetails = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const teamsList = data.teams

    const updatedList = teamsList.map(eachTeam => ({
      name: eachTeam.name,
      id: eachTeam.id,
      teamImgUrl: eachTeam.team_image_url,
    }))

    this.setState({iplTeamsList: updatedList, isLoading: false})
  }

  render() {
    const {iplTeamsList, isLoading} = this.state

    return (
      <div className="home-container">
        <div className="home-header">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            className="ipl-logo"
            alt="ipl logo"
          />
          <h1 className="heading">IPL Dashboard</h1>
        </div>
        {isLoading ? (
          <div className="loader-container" testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <ul className="teams-container">
            {iplTeamsList.map(eachTeam => {
              return <TeamCard teamDetails={eachTeam} key={eachTeam.id} />
            })}
          </ul>
        )}
      </div>
    )
  }
}

export default Home
