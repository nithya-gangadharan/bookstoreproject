import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faEye } from '@fortawesome/free-regular-svg-icons'
import { Link, useParams } from 'react-router-dom'
import { faBackward } from '@fortawesome/free-solid-svg-icons'

import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { paymentApi, viewbookApi } from '../../apis/allApi'
import axiosInstance from '../../apis/axiosInstance'

function ViewBook() {
  const [modalstatus, setmodalstatus] = useState(false)
  const[book,setbook]=useState({})
  const {id}=useParams()
  useEffect(() => {
   getbookdetail()
  }, [])
  
  const getbookdetail=async()=>{
const res=await viewbookApi(id)
console.log(res);
setbook(res.data)

  }
  const makepayment=async()=>{
    const res=await paymentApi(id)
console.log(res);
if(res.status==200){
  const{checkoutUrl}=res.data
  window.location.href=checkoutUrl
}

  }
  return (
    <>
    <UserHeader/>
    <div className='m-5'>
      <div className='border p-5 shadow border-gray-500'>
        <div className='md:grid grid-cols-4 gap-5'>
          <div className='col-span-1'>
            <img  className='w-100 h-100  object-contain' src={book?.imgUrl}   alt="" />

          </div>
          <div className='col-span-3'>
            <div className='flex justify-between'>
              <h1 className='text-xl font-bold'>{book?.title}</h1>
              <button className='text-gray-500'onClick={() => setmodalstatus(true)}>
  <FontAwesomeIcon icon={faEye} />
</button>

            </div>
            <p className='my-3 text-blue-700'>{book?.author}</p>
            <div className='md:grid grid-cols-3 hap-5 my-10'>
              <p className='font-bold'>publisher:{book?.publisher}</p>
              <p className='font-bold'>language:{book?.language}</p>
              <p className='font-bold'>pages:{book?.pages}</p>
              <p className='font-bold'>sellerMail:{book?.sellerMail}</p>
              <p className='font-bold'>price:{book?.price}</p>
              <p className='font-bold'>isbn:{book?.isbn}</p>
            </div>
            <div className='md:md-10 my-4'>
              <p className='text-lg'>{book?.abstract}</p>
            </div>
<div className='flex justify-end gap-2'>
  <Link to={'/all-books'} ><button className="rounded p-2 bg-black text-white"><FontAwesomeIcon icon={faBackward}/>Back</button></Link>
<button onClick={makepayment} className='rounded p-2 bg-green-900 text-white'>Buy@{book?.discountPrice}</button>
</div>
          


          </div>

        </div>
      </div>







    </div>

    
{/* Modal */}
{modalstatus &&
  <div className='relative z-50'>
    <div className='bg-gray-500/75 fixed inset-0'>
      <div className='flex items-center justify-center min-h-screen p-3'>
        <div className='bg-white rounded-2xl w-full max-w-xl overflow-hidden'>

          {/* Header */}
          <div className='bg-black text-white flex items-center justify-between p-3'>
            <h1 className='font-bold'>Book Image</h1>

            <button onClick={() => setmodalstatus(false)}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
            
          </div>
        

          {/* Sample image */}
           <div className='bg-blue-100 p-5'>
               <p className='ms-3'><FontAwesomeIcon icon={faCamera}/> camera clicks of the images</p>
                <div className='bg-blue-100  flex my-4 flex-wrap '>
          
           {
            book?.uploadImages?.map(img=>(
              <img className='md:w-40 w-25 h-50 me-2' src={`${axiosInstance.defaults.baseURL}/uploads/${img}`} alt="" />
            ))
           }
            
          </div>
           </div>
         

        </div>
      </div>
    </div>
  </div>
}

    <Footer/>
    </>
  )
}

export default ViewBook