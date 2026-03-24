import React, { useState } from 'react'
import Main from '../page/Main'
import Side from '../page/Side'

const Home = () => {
     const [bg , setBg] = useState(false)
  return (
    <div  className='flex justify-between'>
          <Side bg = {bg} setBg ={setBg}/>
          <Main bg= {bg} />
    </div>
  )
}

export default Home