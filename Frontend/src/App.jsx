import React from 'react'
import { BrowserRouter,Routes, Route } from "react-router-dom"

import NavBar from '../components/NavBar'
import Home from '../pages/Home'
import Books from '../pages/Books'
import Admin from '../pages/Admin'

export default function App() {
  return (
    <>
      <BrowserRouter>
      <NavBar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/books' element={<Books/>} />
          <Route path='/admin' element={<Admin/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
