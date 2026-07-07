import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Cards from './components/cards'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    name: "john",
    age: 30,
    city: "new york"
  }
   
  let newArray =[1,3,4]
  return (
    <>
      <h1 className='bg-green-400  text-black p-4 rounded-xl  mb-4'>tailwind css</h1>

      <Cards channel="hello props" user={newArray} />
    </>
  )
}

export default App
