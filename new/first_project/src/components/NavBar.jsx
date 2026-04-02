import {Link} from 'react-router-dom'

function NavBar() {
  return (
    <nav>
        <h2>Job Portal</h2>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/login">Login</Link>
    </nav>
  )
}

export default NavBar