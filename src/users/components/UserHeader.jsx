import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faUser } from '@fortawesome/free-regular-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axiosInstance from '../../apis/axiosInstance'
import { routercontext } from '../../contextAPI/RouterGuardContext'
function UserHeader() {
  const navigate=useNavigate()
const[lisitstatus,setliststatus]=useState(false)
const[token,settoken]=useState("")
const[userDp,setUserDp]=useState("")
console.log(userDp);
const [togleDropDown,setTogleDropDown]=useState(false)
console.log(axiosInstance.defaults.baseURL);
const {role,setrole,isauthorized,setisauthorized}=useContext(routercontext)


useEffect(() => {
 if(sessionStorage.getItem("token")&&sessionStorage.getItem("user")){
    settoken(sessionStorage.getItem("token"))
    const user=JSON.parse(sessionStorage.getItem("user"))
    setUserDp(user.picture)
 }
}, [])

const logout=()=>{
  sessionStorage.clear()
  settoken("")
  setUserDp("")
  navigate('/')
  setrole('')
  setisauthorized(false)
}

  return (
    <>
    <div className='grid grid-cols-3'>
<div className='flex items-center'>
    {/* logo */}
    <img src="https://img.magnific.com/free-vector/text-books-library-isolated-icon_24877-83372.jpg?semt=ais_hybrid&w=740&q=80" alt="" width={'80px'} />
    {/* heading */}
    <h1 className='text-3xl font-bold ms-2 md:hidden'>Bookstore</h1>
</div>
<div className='md:flex items-center justify-center hidden'>
 <h1 className='text-3xl font-bold ms-2 '>Bookstore</h1>

</div>
{/* login block */}
<div className='md:flex items-center justify-end hidden'>
    <FontAwesomeIcon icon={faInstagram} className='text-2xl'/>
    <FontAwesomeIcon icon={faTwitter}  className='text-2xl'/>
    <FontAwesomeIcon icon={faFacebook} className='text-2xl'/>
{/* login */}

{
    !token?
    <Link to={'/login'} className='bg-black p-2 text-white rounded-xl font-bold m-3 hover:bg-white hover:text-black  hover:border hover:border-black'><FontAwesomeIcon icon={faUser}></FontAwesomeIcon>Login</Link>
    :
    <div className='relative'>
    <button onClick={()=>setTogleDropDown(!togleDropDown)}><img className='ms-3' src={userDp==""?'https://img.magnific.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3407.jpg?semt=ais_hybrid&w=740&q=80':userDp?.startsWith("https://lh3.googleusercontent.com")?userDp:`${axiosInstance.defaults.baseURL}/uploads/${userDp}`} alt="" style={{width:'50px',height:'50px',borderRadius:'50%'}}/></button>
      {
        togleDropDown&&
        <div className='py-5 px-10 rounded shadow-2xl absolute bg-white right-0'>
      <Link to={'/profile/4'}>Profile</Link>
      <button className='cursor-pointer my-1'>Logout</button>

      </div>
      }
    </div>
}
</div>


    </div>
<nav className='w-full p-3 text-white bg-black'>
    <div className='flex items-center justify-between md:hidden'>
        {/* menu and login */}
        <button onClick={()=>setliststatus(!lisitstatus)}><FontAwesomeIcon icon={faBars}/></button>
        { !token?

        <Link to={'/login'}className='border border-black rounded px-3 py-2 ms-3'>login</Link>
        :
         <div className='relative'>
    <button onClick={()=>setTogleDropDown(!togleDropDown)}><img className='ms-3' src={userDp==""?'https://img.magnific.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3407.jpg?semt=ais_hybrid&w=740&q=80':userDp?.startsWith("https://lh3.googleusercontent.com")?userDp:`${axiosInstance.defaults.baseURL}/uploads/${userDp}`} alt="" style={{width:'50px',height:'50px',borderRadius:'50%'}} /></button>
      {
        togleDropDown&&
        <div className='py-5 px-10 rounded shadow-2xl absolute bg-white text-black right-0'>
      <Link to={'/profile/4'}>Profile</Link>
      <button className='cursor-pointer my-1' onClick={logout}>Logout</button>

      </div>
      }
    </div>
        

}
    </div>
<ul className={lisitstatus?"flex flex-col":'md:flex justify-center items-center hidden'}>
    <Link to={'/'} className='font-bold md:mx-4 md:mt-0'>Home</Link>
    <Link to={'/all-books'} className='font-bold md:mx-4 md:mt-0'>Books</Link>
    <Link to={'/contact'} className='font-bold md:mx-4 md:mt-0'>contact</Link>


</ul>
</nav>

    </>
  )
}

export default UserHeader