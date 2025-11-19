import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './homePage.css'
function HomePage() {
    const [data, setData] = useState({
        Name:"",
        Email:"",
        Department: "",
        ContactNo:"",
        image:""
    })

    const navigate = useNavigate()

    const inputHandler = (e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }
    const imageHandler = (e)=>{
        setData({...data,image:e.target.files[0]})
    }

     
  const validateForm = () => {
    const { Name, Email, Department, ContactNo } = data

   
    if (!Name || !Email || !Department || !ContactNo) {
      alert("Please fill out all the fields.")
      return false
    }

   
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(Email)) {
      alert("Please enter a valid email address.")
      return false
    }

   
    const contactPattern = /^[0-9]{10}$/
    if (!contactPattern.test(ContactNo)) {
      alert("Please enter a valid 10-digit contact number.")
      return false
    }

    return true
  }

    const navigateHandler = (e)=>{
        e.preventDefault()
         if (!validateForm()) return
         
        const form = new FormData()
        form.append('Name',data.Name),
        form.append('Email',data.Email),
        form.append('Department',data.Department),
        form.append('ContactNo',data.ContactNo),
        form.append('image',data.image)
        axios.post("http://localhost:3020/addstudent",form)
        .then((result)=>{
            console.log(result);
            navigate('/add')
            
        })
        .catch((error)=>{
            console.log(error);
            
        })
    }
    return (
        <div>
            <form className='form-box' onSubmit={navigateHandler}>
            <label className='label-class'>Name:</label>
            <input className='input-form' type="text" name='Name' value={data.Name} onChange={inputHandler} required:true /><br/>
            <label className='label-class'>Email:</label>
            <input className='input-form' type="text" name='Email' value={data.Email} onChange={inputHandler}/><br/>
            <label className='label-class'>Department:</label>
            <input className='input-form' type="text" name='Department' value={data.Department} onChange={inputHandler}/><br/>
            <label className='label-class'>Contact Number:</label>
            <input className='input-form' type="text" name='ContactNo' value={data.ContactNo} onChange={inputHandler} /><br/>
            <label className='label-class'>Image:</label>
            <input className='input-form' type="file" name='image' onChange={imageHandler}/><br/>
            <button className='nutton-home' type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default HomePage
