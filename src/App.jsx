import React from 'react'
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import About from './components/About/About'
import Skills_Experience from './components/Skills_Experience/Skills_Experience';
import Projects from './components/Projects/Projects'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className='bg-[#171d32] h-auto w-full overflow-hidden' >
      <Navbar/>
      <Home/>
      <About/>
      <Skills_Experience/>
      <Projects/>
      <Footer/>
    </div>
  )
}

export default App;