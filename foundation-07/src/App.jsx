import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ManualForm from './ManualForm'
import HookForm from './HookForm'

function App() {
  const [tab, setTab] = useState(true)

  return (
    <>

    <div>


      <div className='shell'></div>

      <div className='tab'>

        <button
  onClick={() => setTab("manual")}
  style={{
    backgroundColor: "tomato",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    marginRight: "10px",
    cursor: "pointer",
    fontSize: "16px"
  }}
>
  Controlled-manual
</button>
        <button onClick={()=> setTab("rhf")}>react-hook-form</button>
     
    </div>
      

        <h1>getting started with react</h1>
        
        {tab === "manual" ? <ManualForm/>: <HookForm/>} 
      </div>
    </>
  )
}

export default App
