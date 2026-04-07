import React from 'react'
import './App.css';
import GymNavbar from './Components/Navbar.jsx';
import Hero from './Components/Hero.jsx';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from './Components/Pages/About.jsx';
import Skills from './Components/Skills.jsx';
import Projects from './Components/Projects.jsx';
import Contact from './Components/Contact.jsx';
function Home() {
   return (
    <div>
 <Hero />
 
 </div>
   )
   }
function App() {
 return (
    <div>
     
       <Router>
      <GymNavbar />
      { <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes> }
    </Router>
     
      </div>
    
  )
}

export default App
