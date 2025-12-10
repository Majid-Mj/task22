import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // let initial = 0;
  // const [count, setCount] = useState(initial);

  // const HandlePlus = () => {
  //   setCount(count + 1)
  // }

  // const HandleMinus = () => {
  //   setCount(count -1 )
  // }

  // const HandleClear = () =>{
  //   setCount(count ===  )
  // }





  // return (
  //   <>
  //     <div>
  //       <button onClick={HandlePlus}>+</button>
  //       {count}
  //       <button onClick={HandleMinus}>-</button>
  //       <button onClick={HandleClear}>Clear</button>
  //     </div>
  //   </>
  // )


  const [count , setCount] = useState(0);
  const [forward , setForward] = useState(null)

    useEffect(()=>{
        const counter = setInterval(()=>{
      setCount((prev) => forward === "forward" ? prev +1 : prev -1 )
    },1000)

    return () => clearInterval(counter)
  },[forward])

  
  const run =() =>setForward("forward")
  const baCK =() =>setForward("backward")
  const stop =() =>setForward(null)

  return(
    <div>
      <button onClick={run} >Run</button>
      {count}
      <button onClick={baCK} >RunBAck</button>
      <button onClick={stop} >Stop</button>

      
    </div>
  )
}

export default App
