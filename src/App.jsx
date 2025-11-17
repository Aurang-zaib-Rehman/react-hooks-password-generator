import React from 'react'
import { useState, useCallback, useEffect, useRef} from 'react'
import './App.css'


function App() {
  const [length, setlength] = useState(8);
  const [alloNum, setalloNum] = useState(false);
  const [charAllo, setcharAllo] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null)

  const passGen = useCallback(()=>{
    let pass="";
    let str= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqstuvwxyz"

    if(alloNum) str += "0123456789"
    if(charAllo) str += "!@#$%^&*()-_=+[]{};:,<>./?\|~"

    for(let i=1; i<=length; i++)
    {
      let char = Math.floor(Math.random() * str.length) + 1; 
      pass += str.charAt(char - 1);

          
      setPassword(pass);

    }

    

  }, [length, alloNum, charAllo, setPassword])


  const copyPasswToClipBoard = useCallback(()=> {
    passwordRef.current?.select();
  },[password])


  useEffect(()=>{
    passGen();
  },[length, alloNum, charAllo, setPassword, passGen])

   return (
    <>
      <h1>Password Generator</h1>
      <div className="card">
        <div className="input_btn">
          <input type="text" placeholder='Enter Password' value={password} readOnly ref={passwordRef}/>
          <button onClick={copyPasswToClipBoard}>Copy</button>
        </div>
        <div className="dependencies">
          <div className="range">
            <input type="range" min={8} max={100} value={length} onChange={(e)=> {setlength(e.target.value)}}/> 
            <label>Length: {length}</label>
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
