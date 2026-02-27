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
     setText(faker.lorem.paragraph(30))
 },[])

    useEffect(()=>{
        inputRef.current.focus()

    },[])
    // handling the timer

    useEffect( ()=>{
        if(!isTyping) return 
        const timer = setInterval(()=>{
                    setTimeLeft((prev)=>{
                        if(prev<=1){
                            clearInterval(timer)
                            return 0
                        }
                        return prev - 1
                    })},1000)
                    return ()=>clearInterval(timer)
                 } ,[isTyping])


  

// handling inputs where the inputs bix will not be seen but only characters
const handleInput = (e)=>{
const userinput=e.target.value
setInput(userinput)
if(!isTyping) setIsTyping(true)

    if (charIndex>=text.length || timeLeft === 0) return 0
    const characters = charRef.current
    const typedChar = userinput[charIndex]
    const originalChar = text[charIndex]

    let newMistakes = mistakes
    let newindex = charIndex
    if(typedChar === originalChar){
        characters[charIndex]?.classList.add("bg-green-600")
    }else{
        characters[charIndex]?.classList.add("bg-red-500")
       newMistakes = mistakes +1
        setMistakes(newMistakes)
    }
    newindex=charIndex + 1
    setCharIndex(newindex)
 
     // Adding WPM and CPM 

    const correctChars = newindex - newMistakes
    setCPM(correctChars)
    
    const timeSpent = maxTime - timeLeft
    const wpm = timeSpent > 0 ? math.round((correctChars/5/timeSpent) * 60) : 0
    setWPM(wpm)

    }
   




  return (
    <div className='grid place-content-center bg-orange-400 font-normal grid-rows-2 gap-3   '>
        <div className=' text-2xl '>
            <input type="text" className='z-[-999] opacity-0 absolute  '  onChange={handleInput} 
            ref={inputRef}
            value={input}
            />
             {text.split('').map((char,index)=>(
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