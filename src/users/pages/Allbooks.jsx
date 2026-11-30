import React, { useContext, useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { allBooksApi } from '../../apis/allApi'
import { searchcontext } from '../../contextAPI/Sharecontext'


function AllBooks() {
  const [listStatus,setListStatus]=useState(false)
  const[token,settoken]=useState("")
  const [Books, setBooks] = useState([])
  const [categoryList,setcategoryList]=useState([])
  console.log(categoryList);
  const[dummybooks,setdummybooks]=useState([])
  const {searchkey,setsearchkey}=useContext(searchcontext)
  // console.log(searchkey);
  
  useEffect(() => {
    if(sessionStorage.getItem("token")){
      settoken(sessionStorage.getItem("token"))
      getAllbooks()
    }
  }, [searchkey])
  const getAllbooks= async()=>{
    const res =await allBooksApi(searchkey)
    console.log(res);
    if (res.status == 200) {
        setBooks(res.data)
        setdummybooks(res.data)
        const tempCatgorylist=res.data.map(bk=>bk.category)
        console.log(tempCatgorylist);
        setcategoryList([...new Set(tempCatgorylist)])
        
    }
  }
  const filter =(cat)=>{
 if(cat!='all'){
setBooks(dummybooks?.filter(bk=>bk.category==cat))
 }
 else{
  getAllbooks()
 }
  }


  return (
    <>
    <UserHeader/>
   {
    token?
    <>
     <div  className='flex justify-center items-center flex-col my-5' >
      <h1 className='text-3xl font-bold'>COLLECTIONS</h1>
      <input value={searchkey} onChange={(e)=>setsearchkey(e.target.value)} type="text" className='p-2 border border-black rounded my-5 text-black  placeholder-gray-600' placeholder='search by title'  />

    </div>
      <div className='md:grid grid-cols-5 p-5 md:px-10 gap-5'>
        <div className='col-span-1'>
            <div className='flex justify-between items-center'>
              <h1 className='text-2xl font-semibold'>Filters</h1>
             <button onClick={()=>setListStatus(!listStatus)} className='text-2xl md:hidden'>
               <FontAwesomeIcon icon={faBars} />
             </button>
            </div>
            <div className={`mt-5 ${listStatus? `block`:'md:block hidden'}`}>
             {
              categoryList?.map(cat=>(
                <div>
              <input onClick={()=>filter(cat)} type="radio" name='filter' id={cat}/>
              <label className='ms-3' htmlFor={cat}>{cat}</label>
             </div>
              ))
              }
              <div>
                <input  onClick={()=>filter('all')} type="radio" name="filter" id='no-filter'/>
                <label className='ms-3' htmlFor="no-filter">No Filter</label>
              </div>
            </div>

        </div>
        <div className='col-span-4'>
            <div className='md:grid grid-cols-4'>
              
             { 
             Books.length>0?
              Books?.map(bk=>(
                <div hidden={bk.status=='pending'|| bk?.status=='sold'} className='border rounded shadow text-center w-50 flex flex-col items-center '>
               <Link to={`/book/${bk?._id}/view`}>
                <img src={bk?.imgUrl}  alt=""  />
                </Link>
                <h4 className='text-center'>{bk?.author}</h4>
                <h5 className='text-center'>{bk?.title}</h5>
                <p className='text-center'>{bk?.price}</p>              
              </div>
              ))
              :
              <p>no books found</p>
              }
                
          

            </div>

        </div>

      </div>
    </>
    :
    <div className='w-full h-screen flex justify-center flex-col items-center'>
<img src="https://cdn-icons-gif.flaticon.com/17905/17905764.gif" alt="" width={100} />
<p className='text-xl font-bold mt-2'>please<Link className='text-blue-400 underline' to={'/login'}>login</Link>to explore moree..</p>
    </div>
   }


    <Footer/>
    
    </>
  )
}

export default AllBooks