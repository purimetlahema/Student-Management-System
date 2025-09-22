import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ViewStudent = () => {
  const [users,setUsers]=useState([])
  const navigate = useNavigate()

  const handleData = ()=>{
    axios.get("http://localhost:5000/users")
    .then((x)=>{setUsers(x.data)})
    .catch(err=>console.log(err));
  }
  useEffect(()=>{
    handleData()
  },[])

  const handleUpdate = (id)=>{
    navigate(`/updatestudent/${id}`)
  }

  const handleDelete = (id)=>{
    axios.delete(`http://localhost:5000/users/${id}`)
    .then(()=>{
      console.log("Deleted Successfully");
      navigate("/viewstudent")
      handleData()
    })
    .catch(err=>console.log(err))
  }
  return (
    <>
    <div className="container">
      {users.map((x)=>(
        <div id='details'>
          <h2>Name: {x.name}</h2>
          <p><b>Email: {x.email}</b></p>
          <p><b>Mobile: {x.mobile}</b></p>
          <p><b>Department: {x.departmemt}</b></p>
          <p><b>Course: {x.course}</b></p>
          <button onClick={()=>{handleUpdate(x.id)}}>Update</button>
          <button onClick={()=>{handleDelete(x.id)}}>Delete</button><br /><br />
        </div>
      ))}
    </div>
    </>
  )
}

export default ViewStudent