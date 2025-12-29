import { useState } from 'react'
import './App.css'
import Home from './component/Home.jsx'
import About from './component/About.jsx'
import Contact from './component/Contact.jsx'
import Service from './component/Service.jsx'
import {Routes,Route,Link} from 'react-router-dom'

function App() {
  
  
  return (
    <>
    <nav style={{display:"flex",
  justifycontent: "space-around",
  backgroundcolor: "antiquewhite",
  color:"black",
  border:"1px solid grey"}}>
      <Link to="/">Home </Link>
      <Link to="about">About</Link>
      <Link to="Contact">Contact</Link>
      <Link to="Service">Service</Link>

    </nav>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/service' element={<Service/>}/>

    </Routes>

    
       </>
  )
}

export default App
      
    
