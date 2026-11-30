import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import Sharecontext from './contextAPI/Sharecontext.jsx'
import RouterGuardContext from './contextAPI/RouterGuardContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId='574201135810-mqu2vjec80e8kicrjcfk3ielphkgls44.apps.googleusercontent.com'>
     <Sharecontext>
      <RouterGuardContext>
         <App />
      </RouterGuardContext>
     </Sharecontext>
      </GoogleOAuthProvider>
     </BrowserRouter>
  
  </StrictMode>,
)
