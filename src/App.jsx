import './App.css'
import About from './components/About'
import HomePage from './components/HomePage'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './components/Login'
import User from './components/User'
import UserLayout from './Layout/UserLayout'

function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<UserLayout />}>
          <Route index element={<HomePage />} ></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/user/:id' element={<User />}></Route>
        </Route>
        <Route path='/login' element={<Login />}></Route>
      </Routes>
    </>
  )
}

export default App
