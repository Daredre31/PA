import React, { useState } from 'react'
import { FiMenu } from "react-icons/fi";
import { CiSearch } from "react-icons/ci"
import { IoMdNotificationsOutline } from "react-icons/io"
import { FaUserCircle } from "react-icons/fa"
import { useNavigate } from 'react-router-dom';
import { Menu } from 'antd';
import Side from '../page/Side';
const Nav = () => {

    const [show , setShow] = useState(false);
    const [menu , setMenu] = useState(false)


   
    // am still coming back to add more logic to the input llike on focus it show bring a delete button and soon 

  return (
   <nav className='flex justify-between p-4  items-center' >
    <div className='flex  justify-center items-center
     gap-4 text-black font-semibold text-2xl'>
        <FiMenu  onClick={() => setMenu(!menu)} />
          
        <span  className='text-sm lg:text-xl'>Dashboard</span>
    </div>
   {   show &&
    <div>
        <input type="text" 
        className='border w-[400px] py-[2px] rounded-2xl indent-2'
        placeholder='search task'
        />
    </div>}

     {/* mobile search */}

     <input type="text" placeholder='serch task  ' className='border rounded-md 
     lg:hidden '/>
     
    <div className='flex  gap-14 items-center justify-center 
     text-black font-semibold text-2xl'>
        <CiSearch  onClick={() => setShow(!show)} className='hidden md:flex'/>
        <IoMdNotificationsOutline className='hidden md:flex' />
        <FaUserCircle  className=''/>
    </div>
   </nav>
  )
}

export default Nav