import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
   <>
   <Link to={'/'}>home</Link>
   <Link to={'/register'}>Register</Link>
   <Link to={'/login'}>Login</Link>
   <Link to={'/todo'}>Todo</Link>

   </>
   
   
  )
}

export default Navbar
