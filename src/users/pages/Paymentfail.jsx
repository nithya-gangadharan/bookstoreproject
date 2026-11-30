import React from 'react'
import { Link } from 'react-router-dom'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
function Paymentfail() {
  return (
    <>
        <UserHeader/>
    <div className='container min-h-screen flex justify-center items-center'>
        <div className='md:grid grid-col-2 px-20 justify-center items-center my-3'>
 <div>
    <h1 className='text-red-700 md:text-4xl font-bold'>sorry!! payment is declined</h1>
    <p className='mb-5'>we Apologize the inconvience caused and appreciate your visit to bookstore</p>
   <Link to={'/all-books'} className='bg-green-800 w-60 p-2 rounded-2xl text-white'>Explore more books</Link>
 </div>
 
        </div>
<div className='flex justify-center items-center'>
    <img className='mt-3 rounded-2xl' src="https://i.pinimg.com/originals/9d/16/7e/9d167e72839894c971c90f60ab00d916.gif" alt="failed" width={300}
  height={60}/>
 </div>
    </div>
    <Footer/>
    </>
  )
}

export default Paymentfail