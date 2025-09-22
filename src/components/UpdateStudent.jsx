import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const UpdateStudent = () => {
    const {id} = useParams()
    const navigate = useNavigate()
     const [name,setName]=useState("")
     const [email,setEmail]=useState("")
     const [mobile,setMobile]=useState("")
     const [departmemt,setDepartment]=useState("")
     const [course,setCourse]=useState("")
     
     useEffect(()=>{
        axios.get(`http://localhost:5000/users/${id}`)
        .then((x)=>{
            const {name,email,mobile,departmemt,course}=x.data
            setName(name)
            setEmail(email)
            setMobile(mobile)
            setDepartment(departmemt)
            setCourse(course)
        })
     },[])

     const handleUpdate=(e)=>{
        e.preventDefault()
        const data ={name,email,mobile,departmemt,course}
        axios.put(`http://localhost:5000/users/${id}`,data)
        .then(()=>{
            navigate("/viewstudent")
        })
        .catch((err)=>{console.log(err);
        })
     }
  return (
    <>
    <form >
        <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} placeholder='Enter Name' required/>
        <br /><br />
        <input type="text" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder='Enter Email' required/>
        <br /><br />
        <input type="text" value={mobile} onChange={(e)=>{setMobile(e.target.value)}} placeholder='Enter Mobile' required/>
        <br /><br />
        <input type="text" value={departmemt} onChange={(e)=>{setDepartment(e.target.value)}} placeholder='Enter Department' required/>
        <br /><br />
        <input type="text" value={course} onChange={(e)=>{setCourse(e.target.value)}} placeholder='Enter Course' required/>
        <br /><br />
        <button onClick={handleUpdate}>Update Student</button>
    </form>
    </>
  )
}

export default UpdateStudent