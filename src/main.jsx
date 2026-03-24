import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AddTask } from './Context/AddTask.jsx'
import { TaskCount } from './Context/TaskCount.jsx'


createRoot(document.getElementById('root')).render(
 
  <StrictMode>
     
     <TaskCount>
      <AddTask>

           <BrowserRouter>
        <App />
     </BrowserRouter>
     
      </AddTask></TaskCount>
    
   
   
  </StrictMode>
  
  
)
