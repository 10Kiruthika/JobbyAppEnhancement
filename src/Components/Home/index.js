import './index.css'
import {Component} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'

class Home extends Component {
  render() {
    return (
      <div>
        <Header />
        <div className="bottom_home_container">
          <div className="home_cont">
            <h1 className="homeHead">Find the Job That Fits Your Life</h1>
            <p className="homePara">
              Millions of people are searching for jobs, salary, information,
              company reviews. Find the job that fits your abilities and
              potential
            </p>
            <Link to="/jobs">
              <button className="home_button" type="button">
                Find Jobs
              </button>
            </Link>
          </div>
        </div>
      </div>
    )
  }
}
export default Home
