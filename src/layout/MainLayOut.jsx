import React, { useState } from 'react'
import Navbar from './NavBar'
import Footer from './Footer'
import Routee from '../routes/Routee'
import SubNavbar from './SubNavbar'


export default function MainLayOut() {
  // const [keywords, setKeywords] = useState("")
  return (
    <div>
      <div>
        <Navbar/>
        {/* <SearchProduct/> */}
        <SubNavbar/>
      </div>
      <div>
        <Routee/>
      </div>
      <div>
        <Footer/>
      </div>
    </div>
  )
}
