import React from 'react'
import { useLocation } from 'react-router'

const Navbar = () => {

   let location = useLocation()
    console.log(location.pathname);
    

  return (
    <>
   
    <ul>
      <li>Home</li>
      <li>About</li>
      {
        location.pathname !== "/service" &&
         <li>Serviche</li>
      }
      <li>Pages</li>
      <li>Contact</li>
      <li>Meno</li>
    </ul>
    </>
  )
}

export default Navbar