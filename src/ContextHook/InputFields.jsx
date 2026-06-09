import React, { useContext } from 'react'
import { pass } from '../App';

export default function InputFields() {
    const{formData, setFormData} = useContext(pass);
    const handleChange =(e)=>{
        const{name, value} = e.target;

        setFormData({
            ...formData,
            [name]: value
        })
    }
  return (
    <div className='input-container'>
      <input 
      type="text"
      name = "name"
      placeholder='Enter Name'
      value ={formData.name}
      onChange={handleChange}
      />

      <input 
      type='number'
      name = "age"
      placeholder='Enter Age'
      value ={formData.age}
      onChange={handleChange}
      />

      <input 
      type="text"
      name = "city"
      placeholder='Enter City'
      value ={formData.city}
      onChange={handleChange}
      />

      <div className='output'>
          <h3>Name: {formData.name}</h3>
          <h3>Age: {formData.age}</h3>
          <h3>City: {formData.city}</h3>
      </div>

    </div>
  )
}
