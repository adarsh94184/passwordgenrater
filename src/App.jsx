 import { useState,useCallback,useEffect,useRef } from 'react'
 
import './App.css'
function App(){
  const[length,setlength]=useState(8);
  const[number,setnumber]=useState(false);
  const[char,setchar]=useState(false);
  const[password,setpass]=useState("");
  const passwordref=useRef(null); 
  const passgen=useCallback(()=>{
    let pass=""
    let str="ASDFGHJKLZXCVBNMQWERTYUIOPqwertyuiopasdfghjklzxcvbnm";
    if(number) str+="0123456789";
     if(char) str+="~!@#$%^&*()_+=`?";
     for(let i=0;i<length;i++){
      let x=Math.floor(Math.random()*str.length);
      pass+=str.charAt(x);
     }
      setpass(pass);
  },[length,number,char,password])
  const copypasstoclipboard=useCallback(()=>{
    passwordref.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])
  useEffect(()=>{
    passgen()
  },[length,number,char,setpass])
  return(
    <>
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500
     bg-gray-800'>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
         <div className="flex items-center shadow rounded-lg overflow-hidden mb-5">
        <input
        type='text' value={password} className='outline-none w-full py-1 px-3 bg-white'
        placeholder='password' readOnly 
        ref={passwordref}
        />
        <button
        onClick={copypasstoclipboard} 
        className='outline-none bg-blue-700 text-white px-3 py-0.5 
        shrink-0'> copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className="flex items-center gap-x-1">
          <input 
          type='range'
          name='' id=''
          min={5}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e)=>{ setlength(e.target.value)

          }}
          />
          <label>Length : {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input
          type='checkbox'
          defaultChecked={number}
          id='numberinput'
          onChange={()=>{
            setnumber((prev)=>!prev);
          }}
          />
          <label htmlFor="numberinput">Numbers</label>
        </div>
         <input
          type='checkbox'
          defaultChecked={char}
          id='charinput'
          onChange={()=>{
            setchar((prev)=>!prev);
          }}
          />
          <label htmlFor="charinput">character</label>
      </div>
      </div>
    </>
  )
}
 

export default App
