import React from 'react'
import "../styles/global.css"
import { Link } from 'react-router-dom'


const Nav = () => {
  return (
    <>
      <div className="navbar">

        <div className="left">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-K-8xvN80fjN2xZzwabnjX_ck9TArHfTwgQ&s" alt="" height={"75px"} />
        </div>
        <div className="right">
          <Link className='a' to={"/"}><h2>Home</h2></Link>
          <Link className='a' to={"/addstudent"}><h2>Add</h2></Link>
          <Link className='a' to={"/viewstudent"}><h2>view</h2></Link>
        </div>

      </div>
    </>
  )
}

export default Nav