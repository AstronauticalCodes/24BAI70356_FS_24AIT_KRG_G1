import { Route, Routes } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'

function App() {
  return (
    // <h1>Welcome to the Job Portal</h1>
    <NavBar>
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} />
      </Routes>
    </NavBar>
  )
}

export default App
