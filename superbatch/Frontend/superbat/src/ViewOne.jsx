import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import './addPage.css'
import { useParams } from 'react-router-dom'

function ViewOne() {

    const {id}= useParams()

    const [data, setData] = useState([])

    const fetchData = () => {
        axios.post(`http://localhost:3020/viewonestudent/${id}`)
            .then((result) => {
                console.log(result.data);
                setData(result.data.data)

            })
            .catch((error) => {
                console.log(error);

            })
    }
    useEffect(() => {
        fetchData()
    }, [])


    return (
        <div>
            {
              
                    <div className='display-page'>
                        <h1>Name:{data.Name}</h1>
                        <h1>Email:{data.Email}</h1>
                        <h1>Department:{data.Department}</h1>
                        <h1>ContactNo:{data.ContactNo}</h1>
                        <img className='image-style' src={`http://localhost:3020/uploads/${data?.image?.filename}`} alt="?" />

                    </div>

              
            }
        </div>
    )
}

export default ViewOne
