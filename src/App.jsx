import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/partials/Header'
import Index from './components/Index'
import Browse from './components/Browse'
import Streams from './components/Streams'
import Profile from './components/Profile'
import Details from './components/Details'

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Index/>} />
      <Route path='/browse' element={<Browse/>} />
      <Route path='/details' element={<Details/>} />
      <Route path='/profile' element={<Profile/>} />
      <Route path='/streams' element={<Streams/>} />
    </Routes>
    </>
  )
}

export default App
