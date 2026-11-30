import { faRightToBracket } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routercontext } from '../../contextAPI/RouterGuardContext'

function Adminheader() {
  const navigate=useNavigate()
const {role,setrole,isauthorized,setisauthorized}=useContext(routercontext)

  const logout=()=>{
    sessionStorage.clear()
    navigate('/')
    setisauthorized(false)
    setrole('')
  }
  return (
    <>
    <div className='grid grid-cols-3'>
<div className='flex items-center'>
    {/* logo */}
    <img src="https://img.magnific.com/free-vector/text-books-library-isolated-icon_24877-83372.jpg?semt=ais_hybrid&w=740&q=80" alt="" width={'80px'} />
    {/* heading */}
    <h1 className='text-3xl font-bold ms-2 '>Bookstore</h1>
</div>
<div className='md:flex items-center justify-center hidden'>
 

</div>
<div className='md:flex items-center justify-end hidden'>
    
{/* login */}
<button onClick={logout} className='bg-black p-2 text-white rounded-xl font-bold m-3 hover:bg-white hover:text-black  hover:border hover:border-black'><FontAwesomeIcon icon={faRightToBracket}></FontAwesomeIcon>Logout</button>

</div>

    </div>

    <nav className='w-full p-3 text-white bg-black'>
       <marquee behavior="" direction="">Welcome,admin! you're all set to manage and monitor systems.Let's get to work!</marquee>
    </nav>
    
    </>
  )
}

export default Adminheader