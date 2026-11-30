import React, { createContext, useState } from 'react'
// provider consumer
export const searchcontext=createContext("")



function Sharecontext({children}) {
    const[searchkey,setsearchkey]=useState("")
  return (
    <>
    <searchcontext.Provider value={{searchkey,setsearchkey}}>
        {children}
        </searchcontext.Provider>
    
    </>
  )
}

export default Sharecontext