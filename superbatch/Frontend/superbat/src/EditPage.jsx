import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
function EditPage() {

    const {id} = useParams()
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
 
     const fetchData= (e)=>{
        axios.post(`http://localhost:3020/viewonestudent/${id}`)
        .then((result)=>{
            console.log(result.data);
            setData(result.data.data)
        })
        .catch((error)=>{
            console.log(error);
            
        })
     }
    useEffect(()=>{
        fetchData()
    },[])

    const navigateHandler = (e)=>{
        e.preventDefault()
        const form = new FormData()
        form.append('Name',data.Name),
        form.append('Email',data.Email),
        form.append('Department',data.Department),
        form.append('ContactNo',data.ContactNo),
        form.append('image',data.image)
        axios.post(`http://localhost:3020/editstudent/${id}`,form)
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
            <form onSubmit={navigateHandler}>
            <label className='label-class'>Name:</label>
            <input type="text" name='Name' value={data.Name} onChange={inputHandler} /><br/>
            <label className='label-class'>Email:</label>
            <input type="text" name='Email' value={data.Email} onChange={inputHandler}/><br/>
            <label className='label-class'>Department:</label>
            <input type="text" name='Department' value={data.Department} onChange={inputHandler}/><br/>
            <label className='label-class'>Contact Number:</label>
            <input type="text" name='ContactNo' value={data.ContactNo} onChange={inputHandler} /><br/>
            <label className='label-class'>Image:</label>
            <input type="file" name='image' onChange={imageHandler}/><br/>
            <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default EditPage
