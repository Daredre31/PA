import React, { useState } from 'react'
// import {  personalTodoList } from "../data/task";
// import {  taskCategory } from "../data/task";
import { MdNavigateNext } from "react-icons/md";
import { useAdd } from '../Context/AddTask';

// const catcard = taskCategory.slice(0,1)
// const card =  personalTodoList;

const TaskCard = ({addSmt}) => {

  
    const [span , setSpan] = useState(false);
   
  return (
    <div className='flex flex-col gap-3'>
       
        <div className='border h-15 w-[90%] border-[grey]
         rounded-md shadow-emerald-300 flex items-center gap-2 p-2 relative'
        >
          
                 <button onClick={() =>setSpan(true)} 
                 className= {`border border-[grey] rounded-full w-7 h-7 ${span ? ' bg-green-500' : "bg-white"}`}>
                { span && <span className='text-white text-xl'>✓</span>}
            </button>
            <MdNavigateNext  className='absolute right-4'/>
           
           
            <div className="flex flex-col">
                <h2 className='text-xl font-semi-bold '>{addSmt.task}</h2>
          
            </div>
           
         </div>
      
    </div>
  )
}

export default TaskCard