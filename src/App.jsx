import { useState } from 'react'
import LifecycleComponent from './components/LifecycleComponent';
import LifecycleFuncComponent from './components/LifecycleFuncComponent';

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h3>Классовый компонент</h3>
      <LifecycleComponent />
      <h3>Функциональный компонент</h3>
      <LifecycleFuncComponent />
    </>
  )
}

export default App
