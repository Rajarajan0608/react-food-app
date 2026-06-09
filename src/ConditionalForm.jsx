import React from 'react'
import { useState } from 'react';
import './App.css'

export default function ConditionalForm() {


const [formData, setFormData] = useState({
name: "",
email: "",
phone: "",
password: "",
confirmPassword: "",
address: "",
city: "",
state: "",
country: "",
zipCode: ""
})

const [error, setError] = useState("");

const handleChange = (e) =>{
    const{name, value} = e.target;
    setFormData({
        ...formData,
        [name]: value
    })
}

const handleSubmit = (e)=>{
    e.preventDefault();
  for(let key in formData){
      if(formData[key]===""){
       setError("All fields are required");
       return;
      }
  }
  if(!formData.email.includes("@")){
      setError("Enter valid email")
      return;
  }
  if(formData.phone.length !==10){
    setError("Phone number must contain 10 digits");
    return;
  }
  if(formData.password.length < 6){
    setError("Password must be minimum 6 characters");
    return;
  }
  if(formData.password !== formData.confirmPassword){
    setError("Passwords do not match");
    return;
  }
  if(formData.zipCode.length < 5){
    setError("Enter valid zip code");
    return;
  }

  setError("");
  alert("Form submitted successfully");
  console.log(formData)
}

  return (
    <div className="container"> 
    <form onSubmit={handleSubmit} className="form-box"> 
        <h1>Registration Form</h1>
         {error && <p className="error">{error}</p>} 
         <input 
         type="text"
         name="name" 
         placeholder="Enter Name"
         value={formData.name} 
         onChange={handleChange}
            />

        <input 
         type="email"
         name="email" 
         placeholder="Enter Email"
         value={formData.email} 
         onChange={handleChange}
            />

        <input 
         type="text"
         name="phone" 
         placeholder="Enter Phone Number"
         value={formData.phone} 
         onChange={handleChange}
            />
        
        <input 
         type="text"
         name="password" 
         placeholder="Enter password"
         value={formData.password} 
         onChange={handleChange}
            />
        
        <input 
         type="text"
         name="confirmPassword" 
         placeholder="ConfirmPassword"
         value={formData.confirmPassword} 
         onChange={handleChange}
            />
        
        <input 
         type="text"
         name="address" 
         placeholder="Enter Address"
         value={formData.address} 
         onChange={handleChange}
            />

        <input 
         type="text"
         name="city" 
         placeholder="Enter City"
         value={formData.city} 
         onChange={handleChange}
            />

        <input 
         type="text"
         name="state" 
         placeholder="Enter State"
         value={formData.state} 
         onChange={handleChange}
            />

        <input 
         type="text"
         name="country" 
         placeholder="Enter Country"
         value={formData.country} 
         onChange={handleChange}
            />

        <input 
         type="text"
         name="zipCode" 
         placeholder="Enter ZipCode"
         value={formData.zipCode} 
         onChange={handleChange}
            />

            <button type='submit'>Submit</button>

            </form>
            </div>
    
         
);
}


