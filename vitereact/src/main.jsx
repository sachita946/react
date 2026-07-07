import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'


function MyApp(){
return(
  <div>
  <h1>hi</h1>
  </div>
)
container.appendChild(domElement)
}
// const ReactElement ={
//   type:'a',
//   props:{
//     href:'htts://google.com',
//     target: '_blank'
//   },
//   childern:'click me to visit google'
// }

const sac =(
  <a href ="https.//google.com" target='_blank'>Vist google </a>
)

const anotherUser ="helloooooooo"

const reactElement = React.createElement(
  'a',
  {href:'https://google.com',target:'_blank'},
 'click me to visit google',
 anotherUser

)
createRoot(document.getElementById('root')).render(
 reactElement
  
)