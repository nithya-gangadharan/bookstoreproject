
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routercontext } from '../contextAPI/RouterGuardContext'

function Pnf() {
  const {role}=usecontext(routercontext)
  const navigate=useNavigate()
  const backhome=()=>{
    if(role=='admin'){
      navigate('/dashboard')
    }
    else{
      navigate('/')
    }
  }
  return (
    <div className='min-h-screen flex flex-col justify-center items-center bg-white px-5'>

      <img
        src="https://img.magnific.com/premium-vector/creative-404-error-page-found-illustration-ui-development_1304383-325.jpg?semt=ais_hybrid&w=740&q=80"
        alt="Page not found"
        className='w-72 mb-5'
      />

      <p className='text-3xl font-bold text-gray-800'>
        Oh no!
      </p>

      <p className='text-gray-500 mt-3 text-center'>
        Looks like you are lost. The page is not available.
      </p>

      <Link to='/'>
        <button onClick={backhome} className='bg-amber-500 text-white px-6 py-2 rounded mt-6 hover:bg-amber-600'>
          Back to Home
        </button>
      </Link>

    </div>
  )
}

export default Pnf
