import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { verifypaymentApi } from '../../apis/allApi'

function Paymentsucces() {
  useEffect(() => {
   verifypayment()
  }, [])
  
  const verifypayment=async()=>{
    const sessionId=new URLSearchParams(window.location.search).get("session_id")
    // console.log(sessionId);
    const result=await verifypaymentApi({sessionId})
    console.log(result);
    
    
  }
  return (
    <>
    <UserHeader/>
    <div className='container min-h-screen flex justify-center items-center'>
        <div className='md:grid grid-col-2 px-20 justify-center items-center my-3'>
 <div>
    <h1 className='text-green-700 md:text-4xl font-bold'>Congratulations!!</h1>
    <p className='mb-5'>Than you for purchasing with bookstore.Hope you have a good time with us</p>
   <Link to={'/all-books'} className='bg-green-800 w-60 p-2 rounded-2xl text-white'>Explore more books...</Link>
 </div>
 
        </div>
<div className='flex justify-center items-center'>
    <img className='mt-3 rounded-2xl' src="https://i.pinimg.com/originals/90/13/f7/9013f7b5eb6db0f41f4fd51d989491e7.gif" alt="" width={300}
  height={60}/>
 </div>
    </div>
    <Footer/>
    </>
  )
}

export default Paymentsucces