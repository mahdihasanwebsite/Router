import React from 'react'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import { Routes, Route } from "react-router";
import Layout from './Components/marketLayout/Layout';
import Service from './Pages/Service';
const App = () => {
  return (
   <>
  <Routes>
   
    <Route element={<Layout/>}>
       <Route path='/' element={<Home/>}/>
       <Route path='/service' element={<Service/>}/>
    <Route path='/contact/:id' element={<Contact/>}/>
    </Route>
  
  </Routes>

   </>
  )
}

export default App