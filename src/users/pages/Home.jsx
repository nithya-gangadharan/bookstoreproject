import React, { useContext, useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookApi } from '../../apis/allApi'
import { searchcontext } from '../../contextAPI/Sharecontext'
import { toast } from 'react-toastify'




function Home() {
  const [homeBooks,sethhomebooks]=useState([])
  const {searchkey,setsearchkey}=useContext(searchcontext)
const navigate = useNavigate()
  useEffect(() => {
    
  homeBook()
    
  }, [])
   const homeBook=async()=>{
  const res=await homeBookApi()
  console.log(res);
  if(res.status==200){
   sethhomebooks(res.data)
  }
  
}

const handlesearch=()=>{
  if(!searchkey){
    toast.warning("enter book title")
  }
  else if(!sessionStorage.getItem("token")){
  toast.warning("please login")
  setTimeout(() => {
    navigate("/login")
  }, 2000);
  }
  else if(searchkey&&sessionStorage.getItem("token")){
 navigate("/all-books")
  }
  else{
toast.error("something went wrong")
  }
}
  return (
    <>
    <UserHeader/>
    {/* landing */}
    <div style={{height:'400px'}} className='flex justify-center items-center flex-col bg-[url(/book.jpg)] bg-cover bg-center text-white'>
<div style={{height:'400px',backgroundColor:'rgb(0,0,0,0.5)'}} className='w-full flex justify-center items-center flex-col'>
  <h1 className='text-6xl font-bold ' style={{fontFamily: 'Playwrite NZ Basic'}}>Wonderful Gifts</h1>
<p className='text-xl mt-5'>Give your family and friends a book.</p>
<div className='mt-8'>
  <input onChange={(e)=>setsearchkey(e.target.value)} type="text"placeholder='search book'className='bg-white text-black rounded-2xl w-80 py-2 placeholder:text-gray-500 placeholder:p-3' />
  <FontAwesomeIcon onClick={handlesearch} icon={faMagnifyingGlass} className='text-gray-500' style={{marginLeft:'-40px'}}/>
</div>
</div>
    </div>

    {/* arrivels */}
    <div className=' p-5 flex flex-col  items-center justify-center'>
<h1 className=' text-4xl font-bold'>New Arrivals</h1>
<h1 className='mt-5 text-4xl' style={{fontFamily: 'Playwrite NZ Basic'}}>Explore our latest collection</h1>

{
 homeBooks?.length>0 ?
  
  <div className='mt-5 w-full max-w-4xl mx-auto grid grid-cols-3 gap-5 justify-items-center'>
    {

     homeBooks.map((book)=>(
        <div className='border shadow-md p-3 w-48 flex flex-col items-center rounded-lg'>
    <img
      src={book.imgUrl}
      alt=""
      className='w-32 h-40 object-contain'
    />
    <p className='text-blue-500 text-sm mt-2'>{book.author}</p>
    <p className='text-sm'>{book.title}</p>
    <p className='text-sm'>{book.price}</p>
  </div>
     ))

    }
 

</div>
  :
  <p>loading...</p>
}
{/* <div className='mt-5 w-full flex flex-col '>
  <div className='border shadow-md p-2 w-48 flex flex-col items-center'>
    <img
      src="https://i.pinimg.com/1200x/59/5d/b2/595db227133b3676ca6241098383b094.jpg"
      alt=""
      className='w-32 h-40 object-contain'
    />
    <p className='text-blue-500 text-sm mt-2'>Colleen Hoover</p>
    <p className='text-sm'>It Ends With Us</p>
    <p className='text-sm'>$18</p>
  </div>


</div> */}
  <Link to={'all-books'} className='bg-blue-800 text-white px-6 py-2 mt-7'>
    Explore More
  </Link>

    </div>
    {/* testimony */}
    <section className='flex items-center justify-center flex-col my-6'>

 <h1 className=' text-4xl font-bold'>Testimonials</h1>
<h1 className='mt-5 text-4xl' style={{fontFamily: 'Playwrite NZ Basic'}}>See What Others Are Saying</h1>

      <div className='flex items-center justify-center flex-col my-5'>
<img className='mt-6' src="https://i.pinimg.com/736x/10/0f/f7/100ff7564ed4131a2abdfce5bdd54376.jpg" alt="" style={{borderRadius:'50%', height: '200px' }} />
  <h3 className='text-xl font-bold mt-3'>Stephenie Meyer</h3>

  <p className='text-lg  text-justify mt-5 px-5'>
    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur impedit distinctio similique ea voluptas. Optio fuga magni, enim, molestiae nemo molestias deserunt reprehenderit reiciendis qui cupiditate, velit similique mollitia! Expedita. Lorem ipsum dolor sit amet consectetur adipisicing elit Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum et deleniti ex quisquam harum voluptas sint officia quibusdam aliquam! Maiores eos vel debitis natus atque molestias eum quibusdam minus itaque.
  </p>
      </div>
    </section>


    <Footer/>
    </>
  )
}

export default Home