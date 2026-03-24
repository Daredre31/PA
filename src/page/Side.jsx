import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Side = ({bg , setBg}) => {

   const navigate = useNavigate()
  const goto = () => {
        navigate('/taskbar');
        window.scroll(0,0)
    }

    
   
  return (
    <div className={`${bg ? "bg-white text-blue-600" : "bg-blue-900 text-white" } h-screen
     hidden  lg:flex flex-col justify-between w-50 `}>
        <div className='flex flex-col gap-3.5
        ml-2.5'>
            <h1>checkboard</h1>
            <hr className='w-4/5'/>
            <h2>dashbord</h2>
            <h2 onClick={goto}>task</h2>
            <h2>Analytics</h2>
           <hr className='w-4/5'/>
            <h2>settings</h2>
        </div>
        <div>
        <hr className='w-4/5'/>
            <button className = "border " onClick={() => setBg(!bg)}>dark mode</button>
        </div>
    </div>
  ) 
}

export default Side