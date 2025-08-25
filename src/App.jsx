import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import AboutMe from './components/AboutMe.jsx'
import Services from './components/Services.jsx'
import MyWork from './components/MyWork.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const App = () => {
  return (
    <div className='bg-white text-black dark:bg-[#161513] dark:text-white '>
      <Navbar/>
      <Hero/>
      <AboutMe/>
      <Services/>
      <MyWork/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App