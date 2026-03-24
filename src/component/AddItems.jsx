import React, { useState } from "react";
import {  personalTodoList } from "../data/task";
import {  taskCategory } from "../data/task";
import MyButton from "../UI/Button";

import { useAdd } from "../Context/AddTask";
import { useCount } from "../Context/TaskCount";


  const ctg = taskCategory
    console.log(ctg)
   const newData = personalTodoList;
  console.log(newData)

const AddItems = () => {
  const [task , setTask] = useState("");
  const [category , setCategory] = useState("")
  
  const { setAdd } = useAdd()
  const {setCount} = useCount()
  const {count} = useCount()
 
  const additionOfTask = () => {
    
    if(!task) return
    const findAdd =  newData.find((tl) => tl.task === task);

    const existingTask = JSON.parse(localStorage.getItem("storedTask") || "[]");

    const upDatedTask = [...existingTask , findAdd];

    localStorage.setItem("storedTask" ,JSON.stringify(upDatedTask) )
    setAdd(upDatedTask)
    setCount(upDatedTask.length)
  }

  

   
        return (
       <section className="flex flex-col">
        <div className=' w-screen lg:w-280 mx-auto p-6  bg-white  border border-white rounded-md '>
       
       <h1 className='mb-5 font-semibold text-xl'>Add task</h1>

       <div className=" flex flex-col gap-2.5 lg:flex-row ">

        
        <select
        className="appearance-none w-full sm:w-44 border border-gray-300 rounded-lg pl-4 pr-8 py-2.5 text-sm
         text-gray-700 bg-white focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500
          cursor-pointer hover: bg-blue-600"
          onChange={(e) => setTask(e.target.value) } 
          value={task}>
            <option value="" >select Today"s Task</option>
        {newData.map((list) => (
            <option key={list.id} value={list.task} className="absolute bottom-0">{list.task}</option>
       ))}
        </select> 
        
      
       <select 
         className="appearance-none w-full sm:w-44 border border-gray-300 rounded-lg pl-4 pr-8 py-2.5 text-sm
         text-gray-700 bg-white focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 cursor-pointer"
         value={category}
         onChange={(e) => setCategory(e.target.value)}>
        <option value=""> select task categoryt</option>
          {ctg.map((cat) => (
            <option key={cat.id} value={cat.cat}>{cat.cat}</option>
          ))}
       </select>
          <MyButton text="Add task" click={additionOfTask}/>
         
        
          </div>
          
    </div>

   
    </section>
  )

      }
  

export default AddItems