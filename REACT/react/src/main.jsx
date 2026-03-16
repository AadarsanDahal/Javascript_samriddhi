import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Greeting from './greeting.jsx'
import Userinfo from './userinfo.jsx'
import ThemeUpdate from './day6/ThemeUpdate.jsx'
import ConditionalRendering from './day6/ConditionalRending.jsx'
import Check from './day6/Check.jsx'
import ListRendering from './day6/ListRendering.jsx'
import UncontrolledForm from './day8/UncontrolledForm.jsx'
import ControlledForm from './day8/controlledForm.jsx'


createRoot(document.getElementById('root')).render(
  <div>
    <ControlledForm />
    <UncontrolledForm />
  </div>
 

  // <StrictMode>
  //   <App />
  //   <Greeting />
  //   <div>
  //       <Userinfo name="John Doe" age={30} address="123 Main St" />
  //   </div>

  //   <ThemeUpdate />
  //   <ConditionalRendering />
  // <Check isLoggedIn={false} />
 

 




  // </StrictMode>,

  
)
