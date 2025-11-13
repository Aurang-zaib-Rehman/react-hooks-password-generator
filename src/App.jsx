import React from 'react'
import { useState, useCallback } from 'react'
import './App.css'


function App() {
  const [lenght, setlenght] = useState(8);
  const [alloNum, setalloNum] = useState(false);
  const [charAllo, setcharAllo] = useState(false);
  const [password, setPassword] = useState("");

  const passGen = useCallback(()=>{
    let pass="";
    let str= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqstuvwxyz"

    if(alloNum) str += "0123456789"
    if(charAllo) str += "! @ # $ % ^ & * ( ) - _ = + [ ] { } ; : '  , < > . / ? \ | ~ `"

    for(i=1; i<=Array.length; i++)
    {
      let char = Math.floor(Math.rendom() * str.length + 1);
      pass = str.charAt(char);
    }

    setPassword = pass;
  }, [lenght, alloNum, charAllo, setPassword])

  return (
    <>
      <h1>Password Generator</h1>
      <div className="card">
        <div className="input_btn">
          <input type="text" placeholder='Enter Password' value={password} readOnly/>
          <button>Copy</button>
        </div>
        <div className="dependencies">
          <div className="range">
            <input type="range" min={8} max={100} value={lenght} onChange={(e)=> {setlenght(e.target.value)}}/> 
            <label>Length: {lenght}</label>
          </div>
          <div className="numCeckBox">
            <input type="checkbox" defaultChecked={alloNum} id='numberInput' onChange={() =>{setalloNum((prev) => !prev);}} />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="cahrCheckBox">
            <input type="checkbox" defaultChecked = {charAllo} id='charInput' onChange={()=> {setcharAllo((prev) => !prev)}} />
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
