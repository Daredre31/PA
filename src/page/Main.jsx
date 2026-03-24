import React from 'react'
import Greeting from '../component/Greeting&range'
import Nav from '../component/Nav'
import AddItems from '../component/AddItems'
import Footer from './Footer'


const Main = ({bg}) => {
  return (
 <div className={`w-[90%] ${bg ? "bg-black/50 text-white" : " bg-[#80808031]"} sm:bg-gray-200 h-screen w-screen relative`}>
    <Nav />
       <Greeting />
       <AddItems />
      <div className='absolute bottom-6 flex items-center justify-center w-full fixed lg:hidden'>
        <Footer />
      </div>
 </div>
    
 
 
    
      
  
  )
}

export default Main
