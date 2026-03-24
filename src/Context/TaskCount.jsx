import React, { useContext, useState } from 'react'
import { createContext } from 'react'

 const Counter = createContext()
 export const TaskCount = ({children}) => {
    const [count , setCount] = useState(0)
  return (
      <Counter.Provider value={{count , setCount}} >
        {children}
      </Counter.Provider>
  )
}

 export const useCount = () =>  useContext(Counter)