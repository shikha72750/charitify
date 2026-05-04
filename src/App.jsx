import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Navbar from './components/Navbar'
import Donation from './components/Donation'
import Blogs from './components/Blogs'
import Login from './components/Login'
import Pages from './components/Pages'
import Contact from './components/Contact'
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/blog" element={<Blogs />} />
          <Route path="/pages" element={<Pages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />


        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App