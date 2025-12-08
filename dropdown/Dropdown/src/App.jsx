import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dropy from './Dropy'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>This is dropdown</h1>
      <Dropy/>
    </>
  )
}

export default App
