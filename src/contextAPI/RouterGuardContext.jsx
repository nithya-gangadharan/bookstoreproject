import React, { createContext, useEffect } from 'react'
import { useState } from 'react'

export const routercontext=createContext('')

function RouterGuardContext({children}) {
    const [role,setrole]=useState('')
    const [isauthorized,setisauthorized]=useState(false)

    useEffect(() => {
     if(sessionStorage.getItem("token")&& sessionStorage.getItem("user")){
     const user=JSON.parse(sessionStorage.getItem('user'))
     setisauthorized(true)
     setrole(user.role)
     }
    }, [role,isauthorized])
    
  return (
   <routercontext.Provider value={{role,setrole,isauthorized,setisauthorized}}>
   {children}
   </routercontext.Provider>
  )
}

export default RouterGuardContext