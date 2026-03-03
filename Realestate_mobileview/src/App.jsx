import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Realestatemang from './admin/Realestatemang';
import Login from './admin/Login'

/** Web **/



function App() {
  return (
   <Routes>
          <Route path="/" element={<Login/>}></Route>
          <Route path="/admin/login" element={<Login/>}></Route>
          <Route path="/admin/realestatemang/*" element={<Realestatemang />}></Route>

          
          
        </Routes>
  )
}

export default App