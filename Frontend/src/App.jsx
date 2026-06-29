import React, { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [message,setMessage]=useState("")
  const [messages,setMessages]=useState([])
  const bottomRef=useRef()

  const handleMessage=()=>{
    setMessages([...messages,{text:message,sender:"me"}])
    setMessage("")
    console.log(message,messages)
     setTimeout(() => {
    setMessages(prev => [
      ...prev,
      {text:"Hello",sender:'other'}
    ])
  }, 1000,2000)
  }

  useEffect(()=>{
    bottomRef.current?.scrollIntoView({behavior:"smooth"}) 
  },[messages])

  return (
    <div>
    <div className='container'>
      <input type="text" className='input-field' value={message} onChange={(e)=>{setMessage(e.target.value)}}/>
      <button className='send-btn' onClick={handleMessage}>Send</button>
      </div>
      {
      messages.map((msg, index) => (
  <div key={index}
  style={{display:"flex",justifyContent:msg.sender==="me"?"flex-end":"flex-start"}}>
    <p style={{ background: msg.sender === "me" ? "#4CAF50" : "#ccc",
        color: msg.sender === "me" ? "white" : "black",
        padding: "8px 12px",
        borderRadius: "10px",
        maxWidth: "200px"
    }}>{msg.text}</p>
   
  </div>
  
  

))

}
 <div ref={bottomRef}></div>
</div>

  )
}

export default App
