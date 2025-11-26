import React, { useEffect, useState } from 'react'

function App() {

  const[counter,setCounter]=useState(0);
  const[data,setData]=useState(0);

useEffect(()=>{
   callOnce();
},[counter])

  function callOnce(){
console.log("callOnce function called")
  }
 
  return (
    <div>
      <h2> UseEffect hook </h2>
      <button onClick={()=>setCounter(counter+1)}>Counter{counter}</button>
      <button onClick={()=>setData(data+1)}>Data{data}</button>
    </div>
  )
}

export default App
