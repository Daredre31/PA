import React from 'react'
import { IoMdHome } from "react-icons/io";
import { IoBagCheckSharp } from "react-icons/io5";
import { IoStatsChartSharp } from "react-icons/io5";
import { IoSettingsSharp } from "react-icons/io5";



const Footer = () => {

 

  
  return (
      <div className='flex gap-3 bg-[#8080803a]
        py-2 px-6 rounded-md text-black/60 items-center w-[300px]  justify-between items-center'>
          <span  className='flex flex-col items-center'> <IoMdHome className='text-2xl text-blue-900'/>  Home</span>
          <span  className='flex flex-col items-center'> <IoBagCheckSharp  className='text-2xl text-blue-900'/>Task</span>
          <span className='flex flex-col items-center'> <IoStatsChartSharp className='text-2xl text-blue-900'/>  Home</span>
          <span className='flex flex-col items-center'> <IoSettingsSharp className='text-2xl text-blue-900'/>  settings</span>
        </div>
  )
}

export default Footer