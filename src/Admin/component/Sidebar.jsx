import { faGear, faHome } from '@fortawesome/free-solid-svg-icons'
import { faBook } from '@fortawesome/free-solid-svg-icons/faBook'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosInstance from '../../apis/axiosInstance'

function Sidebar({updatesttus}) {
  const [name,setname]=useState("")
   const[pic,setpic]=useState("")

   useEffect(() => {
     if(sessionStorage.getItem("user")){
       const user=JSON.parse(sessionStorage.getItem("user"))
      setname(user.username)
      setpic(user.picture)
      
     
     }
   }, [updatesttus])
  return (
    <>
<div className='bg-blue-300  min-h-screen flex flex-col items-center justify-start pt-6 '>
  <img style={{width:'180px',height:'180px',borderRadius:'50%'}} className='mt-0' src={pic =="" ?'https://i.pinimg.com/1200x/62/e7/f0/62e7f0dbb72e5161b15e7c62d69a2379.jpg': `${axiosInstance.defaults.baseURL}/uploads/${pic}`} alt="" />
  <h2 className='font-bold text-2xl mt-4 '>{name}</h2>
  <div className='mt-5'>
    <div className='mt-3'>
<Link to={'/dashboard'}className='text-lg' ><FontAwesomeIcon icon={faHome}></FontAwesomeIcon> Home</Link>

</div>
<div className='mt-3'>
<Link to={'/resource'} className='text-lg'><FontAwesomeIcon icon={faBook}></FontAwesomeIcon> All Books</Link>

</div>
<div className='mt-3'>
<Link to={'/settings'} className='text-lg' ><FontAwesomeIcon icon={faGear}></FontAwesomeIcon> Settings</Link>

</div>

  </div>
</div>


    </>
  )
}

export default Sidebar