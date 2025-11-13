import './index.css'
import {Link} from 'react-router-dom'

const Header = () => (
  <div className="header-container">
    <ul className="link-container">
      <li className="link">
        <Link to="/">Home</Link>
      </li>
      <li className="link">
        <Link to="/about">About</Link>
      </li>
    </ul>
  </div>
)

export default Header
