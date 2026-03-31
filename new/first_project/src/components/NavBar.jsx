import {Link} from 'react-router-dom'

function NavBar() {
  return (
    <nav>
        <h2>Job Portal</h2>
        <a href="/">Home</a>
        <br />
        <a href="/about">About</a>
        <br />
        <a href="/contact">Contact</a>
    </nav>
  )
}

export default NavBar