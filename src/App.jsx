import { useState, useRef } from 'react'
import List from './List'


function App() {
  const [foods, setFoods] = useState([
    { id: 1, title: 'Apple', price: 12 },
    { id: 2, title: 'Orange', price: 7 },
    { id: 3, title: 'Watermelon', price: 11 },
    { id: 4, title: 'Pear', price: 6 },
    { id: 5, title: 'Pineapple', price: 9 }
  ])

  const inputRef = useRef(null)
  const focusInput = () => {
    inputRef.current.focus()
  }

  return (
    <>
      <input ref={inputRef} type='text' />
      <button onClick={focusInput}>FOCUS</button>
      <List foods={foods} setFoods={setFoods} />
    </>
  )
}

export default App
