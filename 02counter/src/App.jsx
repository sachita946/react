import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 let [counter,setCounter] = useState(15)

 //let counter=15
 const addValue=() =>{
  console.log("clicked",counter)
  counter = counter +1
  // setCounter(counter+1) 
   setCounter(counter)

 }

 const removeValue=()=>{
  console.log("clicked",counter ) 
  setCounter(counter-1)
 }

  return (
    <>
      <h1> hello counter</h1>
      <h2> counter value: {counter}</h2>
      

      <button onClick={addValue}> Add value</button>
      <br/>
      <button onClick ={removeValue} >remove value</button>
      <p>footer:{counter} </p>
    </>
  )
}

export default App
