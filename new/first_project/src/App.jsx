import { Route, Routes } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Details from './pages/JobsDetails'
import NotFound from './pages/NotFound'
import Login1 from './pages/Login1'

function App() {
  return (
    // <h1>Welcome to the Job Portal</h1>
    <div>
    <NavBar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/details/:id" element={<Details/>} />
      <Route path="/login" element={<Login1/>} />
      <Route path="*" element={<NotFound />} />
    </Routes>

    </div>
  )
}

export default App
