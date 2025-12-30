import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Tasks } from './tasks/tasks'
import { Timer } from './timer/timer'
import { Counter, CounterWithColor } from './reactDocTasks/useCount'
import Canvas from './reactDocTasks/5usePointerPosition/5canvas'
import { TitleSync } from './1titleSync'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TitleSync />
      {/* <Timer />
      <Tasks /> */}
      {/* <Counter /> */}
      {/* <CounterWithColor /> */}
      {/* <Canvas /> */}
    </>
  )
}

export default App
