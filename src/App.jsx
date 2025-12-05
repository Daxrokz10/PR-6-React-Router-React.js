import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/partials/Header'
import Index from './components/Index'


function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Index/>} />
    </Routes>
    </>
  )
}

export default App
