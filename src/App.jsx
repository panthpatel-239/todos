import { useState } from 'react'
import Todo from './todo.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Todo />
    </>
  )
}

export default App
