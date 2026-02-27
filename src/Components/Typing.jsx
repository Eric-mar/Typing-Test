import React, { useEffect, useRef, useState } from 'react'
import {faker} from '@faker-js/faker';

function Typing() {
    // const RandomSentences = faker.lorem.paragraph(10)
    const [text,setText] = useState("")
    const maxTime = 60
    const [input,setInput]=useState("")
    const [timeLeft, setTimeLeft]=useState(maxTime)
    const [mistakes,setMistakes]=useState(0)
    const [charIndex,setCharIndex] = useState(0)
    const [WPM, setWPM]=useState(0)
    const [CPM,setCPM]=useState(0)
    const [isTyping, setIsTyping]=useState(false)

    const inputRef = useRef(null)
    const charRef = useRef([])

 useEffect(()=>{
     setText(faker.lorem.paragraph(10))
 },[])

    useEffect(()=>{
        inputRef.current.focus()

    },[])

    

// handling inputs where the inputs bix will not be seen but only characters
    const handleInput = (e)=>{
        const characters = charRef.current
        const currentChar = charRef.current[charIndex]

    }



  return (
    <div className='grid place-content-center bg-orange-400 font-normal grid-rows-2 gap-3   '>
        <div className=' text-2xl '>
            <input type="text" className='z-[-999] opacity-0 absolute  '  onChange={handleInput} 
            ref={inputRef}/>
             {text.split("").map((char,index)=>(
                <span key={index} ref={(e) => (charRef.current[index] = e )} className='border-b-2-blue-500 '> {char} </span>
             ))}
        </div>
        <div className='grid grid-cols-5 justify-end items-end gap-2 '>
                <p >Time Left: <strong>{timeLeft}</strong></p>
                <p >Mistakes: <strong> {mistakes}</strong></p>
                <p >WPM: <strong> {WPM}</strong> </p>      
                 <p >CPM: <strong> {CPM}</strong></p>      
                   <button className='bg-green-500 border h-15 w-20 rounded-2xl'>Try Again</button>
        </div>
    </div>
  )
}

export default Typing