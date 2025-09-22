import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AboutMe from '../components/AboutMe'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
const App = () => {
  return (
  <>
  <Navbar/>
  <div id="home">
    <HeroSection/>
  </div>
  <div id="about">
  <AboutMe/>
  </div>
  <hr />
  <div id="skills">
  <Skills/>
  </div>
  <hr />
  <div id="projects">
  <Projects/>
  </div>
  <hr />
  <div id="contact">
  <Contact/>
  </div>
  <Footer/>
  </>
  )
}

export default App