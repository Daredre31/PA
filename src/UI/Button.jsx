import React from 'react'

const MyButton = ({text , click}) => {
  return (
    <button className='border px-5 py-1 rounded-md 
    bg-blue-500 hover:bg-white text-white hover:text-blue-500 
    font-semibold '
    onClick={click}>{text}</button>
  )
}

export default MyButton