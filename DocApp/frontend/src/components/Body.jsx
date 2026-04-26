import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import WhatsappFloat from './WhatsappFloat'
import HelpPopup from './HelpPopup'
import ScrollToTopButton from './ScrollToTopButton'

const Body = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <WhatsappFloat />
      <HelpPopup/>
      <ScrollToTopButton/>
      <Navbar />
      <main className="flex-grow ">
        <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default Body
