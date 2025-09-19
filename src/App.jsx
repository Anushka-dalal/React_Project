// import { useState } from 'react'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Welcome from './Welcome'
import Login from  './login'
import Register from './register'
import Dashboard from './Dashboard'
import Users from './Users'
import Profile from './Profile'


function App() {

  return (
    <>
      <Routes>
          <Route path='/' element={<Welcome />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/dashboard' element={<Dashboard/>}></Route>
          <Route path='/users' element={<Users/>}></Route>
          <Route path='/profile/:id' element={<Profile/>}></Route>
      </Routes>

      {/* <Footer/> */}
    </>
  )
}

export default App
