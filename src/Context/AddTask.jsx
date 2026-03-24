import React, { createContext, useContext, useEffect, useState } from 'react'


const AddContext = createContext()
 export const AddTask = ({children}) => {

  const [add, setAdd] = useState(() => {
  try {
    const stored = localStorage.getItem("storedTask")
    return stored ? JSON.parse(stored) : []
  } catch {
    localStorage.removeItem("storedTask")
    return []
  }
})

  return (
    <AddContext.Provider value={{add , setAdd}} >
      {children}
    </AddContext.Provider>
  )
}

export const useAdd = () => useContext(AddContext)