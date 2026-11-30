
import { faUser } from '@fortawesome/free-solid-svg-icons'
import './App.css'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import { Route, Routes } from 'react-router-dom'
import Home from './users/pages/Home'
import Profile from './users/pages/Profile'
import Dashboard from './Admin/pages/Dashboard'
import Settings from './Admin/pages/Settings'
import Allbooks from './users/pages/Allbooks'
import Viewbook from './users/pages/Viewbook'
import Contact from './users/pages/Contact'
import Resource from './Admin/pages/Resource'
import Preloader from './components/Preloader'
import { useContext, useState } from 'react'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'
  import { ToastContainer} from 'react-toastify';
import Paymentfail from './users/pages/Paymentfail'
import Paymentsucces from './users/pages/Paymentsucces'
import { routercontext } from './contextAPI/RouterGuardContext'

function App() {
 const [loading,setloading]=useState(true)
const {role,setrole,isauthorized,setisauthorized}=useContext(routercontext)
setTimeout(() => {
  setloading(false)
},2500);
  return (
   <>
   <ToastContainer
position="top-center"
autoClose={5000}
theme="colored"

/>
  <Routes>
<Route path='/' element={loading?<Preloader/>:<Home/>}/>
<Route path='/register' element={<Auth insideRegister/>}/>
<Route path='/login' element={<Auth/>}/>
<Route path='/all-books' element={<Allbooks/>}/>
{
  role=='user' &&
  <>
<Route path='/book/:id/view' element={<Viewbook/>}/>

<Route path='/profile/:id' element={<Profile/>}/>
<Route path='/cancel' element={<Paymentfail/>}/>
<Route path='/sucess' element={<Paymentsucces/>}/>
</>
}

<Route path='/contact' element={<Contact/>}/>

{
  role=='admin'&&
  <>
<Route path='/dashboard' element={<Dashboard/>}/>
<Route path='/resource' element={<Resource/>}/>
<Route path='/settings' element={<Settings/>}/>
</>
}
<Route path='/*' element={<Pnf/>}/>











  </Routes>
   </>
  )
}

export default App
