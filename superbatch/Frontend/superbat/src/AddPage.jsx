import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import './addPage.css'
import { Link } from 'react-router-dom'
function AddPage() {
    const [data, setData] = useState([])

    const fetchData = () => {
        axios.post("http://localhost:3020/viewallstudents")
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
 
    const deleteStudent = (id) => {
        axios.post(`http://localhost:3020/deletestudent/${id}`)
            .then((result) => {
                console.log(result.data);

            })
            .catch((error) => {
                console.log(error);

            })
    }

    return (
        <div>
            {
                data.map((items) => (
                    <div className='display-page' key={items._id}>
                        <h1>Name:{items.Name}</h1>
                        <h1>Email:{items.Email}</h1>
                        <h1>Department:{items.Department}</h1>
                        <h1>ContactNo:{items.ContactNo}</h1>
                        <img className='image-style' src={`http://localhost:3020/uploads/${items?.image?.filename}`} alt="?" />
                        <button onClick={() => deleteStudent(items._id)}>Delete</button>
                        <Link to={`/edit/${items._id}`}>
                            <button>Edit</button>
                        </Link>
 
                        <Link to={`/viewone/${items._id}`}>
                            <button>View</button>
                        </Link>

                    </div>

                ))
            }
        </div>
    )
}

export default AddPage
