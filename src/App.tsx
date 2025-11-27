import { useState } from "react"


function App() {
  const [Count, setCount] = useState(0)

  return (
    <>
    <h1>Hello, word!</h1>
      <button onClick={()=> setCount(Count + 1)}>
        Count {Count}
      </button>
    </>
  )
}

export default App
