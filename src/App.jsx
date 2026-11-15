// import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Biography from './pages/biography'
import Award from './pages/award'
import Gallery from './pages/gallery'
import Reference from './pages/reference'
import Research from './pages/research'
import Selectwork from './pages/selectwork'
import Education from './pages/education'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/biography' element={<Biography/>}/>
        <Route path='/award' element={<Award/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/references' element={<Reference/>}/>
        <Route path='/research' element={<Research/>}/>
        <Route path='/selectwork' element={<Selectwork/>}/>
        <Route path='/education' element={<Education/>}/>
      </Routes>
    </>
  )
}

export default App
