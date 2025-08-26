import { useState } from 'react'
import StarRating from './components';
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <StarRating noOFstars={10} />
    </>
  )
}

export default App
