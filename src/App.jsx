import React, { useState } from 'react'

import { Route,  Routes } from 'react-router-dom'
import TaskCard from './component/TaskCard'
import Home from './Home/Home'
import TaskBar from './page/TaskBar'
import Footer from './page/Footer'



 const App = () => {
  
  return (
    <div>
      
      
      
        <Routes >
          <Route path = '/' element ={ <Home />} />
          <Route path='/taskcard' element= {<TaskCard />} />
          <Route path='/taskbar' element= {<TaskBar />} />
          <Route path='/footer' element= {<Footer />} />F
        </Routes>
    </div>
  )
}

export default App