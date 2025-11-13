import './index.css'
import Header from '../Header'
import LogoutButton from '../LogoutButton'

const Home = () => (
    <div className="home-container">
    <Header />
    <h2 className="home-heading">Home Route</h2>
    <LogoutButton /> 
    </div>
)

export default Home