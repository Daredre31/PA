import axios from 'axios';
import React, { useEffect, useState } from 'react'



 const percentage = 100
const Greeting = () => {
  const [greet , setGreet] = useState("");
    const [range , setRange ] = useState(percentage);
    const [dailyQuote , setDailyQuote] = useState("")
    const [quoteAuthor , setQuoteAuthor] = useState("")

    // for date
     const date = new Date();
     const hour = date.getHours();
     console.log(hour)

   useEffect(() => {

      const NewDayQuote = async() => {
         try {
        const Quote = await axios.get("https://api.api-ninjas.com/v2/quoteoftheday" , {
          headers: { "X-Api-Key": "JF1ChBGz5FIaP56ZvotL0oF2Mrlo5W8RBtwtbZwf" }
        
        })
         console.log(Quote.data)
          setDailyQuote(Quote.data[0].quote)
          setQuoteAuthor(Quote.data[0].author)
           
         } catch (error) {
          console.log(error)
         }
       }

       NewDayQuote()

      if(hour < 12 ) {
        setGreet("Good Morning , Daredre 👋")
      } else if (hour < 17) {
        setGreet("Good Afternoon , Daredre 👋")
      } else if(hour > 16) {
        setGreet("Good Evening , Daredre 👋")
      }

       
   }, [])  
  return (
    <div className='p-4 flex flex-col gap-3 '>
     
     <div>
        <p className='font-bold text-xl '>
            {greet}
        </p>
        </div>

        {/* quote div */}
        <div className=' relative'>
           <p>"{dailyQuote}"</p>
           <p className=' absolute right-0 italic'> autor : {quoteAuthor}</p>
        </div>

    <div className='mt-5'>
        <p> Today {range}% of your task are completed</p>

        <input type="range" 
        className='  w-[90%] h-2 bg-green-400 rounded-lg appearance-none cursor-pointer
  [&::-webkit-slider-thumb]:
  [&::-webkit-slider-thumb]:rounded-full
  [&::-webkit-slider-thumb]:bg-blue-500'
        min={0}
        max={percentage}
        value={range}
        onChange={(e) => setRange(e.target.value)}/>
        <span>{range}%</span>
        </div>
    </div>
  )
}

export default Greeting