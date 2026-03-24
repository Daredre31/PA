import React, { useEffect, useState } from 'react'
import MyButton from '../UI/Button'
import { useAdd } from '../Context/AddTask'
import TaskCard from '../component/TaskCard'
import { useCount } from '../Context/TaskCount'

const TaskBar = () => {
  
  const {add} = useAdd()
  const {count} = useCount()
 
  return (
    <div className='bg-gray-100 h-screen'>
      <nav className='flex justify-between p-8 items-center bg-white border-b-gray-400'>
        <div className='text-xl font-semibold'>Task</div>
        <div className='flex gap-5 bg-[#8080803a]
        py-2 px-6 rounded-md text-black/60 items-center'>
          <span className=' hover:bg-white   hover:py-1 hover:px-2 hover:rounded-md hover:cursor-pointer'>Daily</span>
          <span className=' bg-white  hover  py-1  px-2  rounded-md cursor-pointer'>Monthly</span>
          <span className=' bg-white  hover  py-1  px-2  rounded-md cursor-pointer'>Yearly</span>
        </div>
        <div>
          <MyButton text='Add ask'/>
        </div>
      </nav>

      <section  className='flex'>
      <div className='flex w-[80%] h-screen flex-col p-5 text-[15px] '>
        <div className='flex gap-3'>
       <span className='bg-white text-gray-500 py-1 px-4 rounded-md active:bg-blue-400'>all</span>
      <span  className='bg-white text-gray-500 py-1 px-4 rounded-md active:bg-blue-400'>completed</span>
      <span  className='bg-white text-gray-500 py-1 px-4 rounded-md active:bg-blue-400'>pending</span>
      <span  className='bg-white text-gray-500 py-1 px-4 rounded-md active:bg-blue-400'>high-priority</span>
        </div>
       <div className='flex flex-col gap-2.5 mt-3.5  '>
         {add.map((x) => (
      <TaskCard addSmt={x} />  
    ))}
       </div>
       
    </div>

    <div className='bg-white h-screen w-[20%] p-4'>
        <h4 className='text-gray-500'>today's overview</h4>
        <div className='mt-2 flex flex-wrap gap-3 '>
          <div className='bg-gray-300 h-20 w-25 p-2  rounded-md'>
            <h2 className='text-gray-500'>Total Task</h2>
            <p className='text-xl text-blue-700'>{count}</p>
          </div>
          <div className='bg-gray-300 h-20 w-25 p-2  rounded-md'></div>
          <div className='bg-gray-300 h-20 w-25 p-2  rounded-md'></div>
          <div className='bg-gray-300 h-20 w-25 p-2  rounded-md'></div>
        </div>
    </div>
         
      </section>
    </div>
  )
}

export default TaskBar