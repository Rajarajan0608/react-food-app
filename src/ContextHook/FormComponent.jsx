import React, { useContext } from 'react'
import { pass } from '../App'
import InputFields from './InputFields'

export default function FormComponent() {
    const{mode, setMode} = useContext(pass);
  return (
    <div className='form-box'>
      <h1>Context Form</h1>
      <button className='theme-btn'
      onClick={()=>setMode(mode === "light" ? "dark": "light")

      }>
        Switch to{mode ==="light" ? "Dark" : "Light"}Mode

      </button>
      <InputFields/>
    </div>
  )
}
