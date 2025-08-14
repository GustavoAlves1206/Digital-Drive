import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import vfoto1 from './pages/img/foto1.jpg'
import vfoto3 from './pages/img/foto3.jpg'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://www.corinthians.com.br/" target="_blank">
          <img src={foto1} className="logo" alt="Vite logo" />
        </a>
        <a href="https://www.dominos.com.br/" target="_blank">
          <img src={vfoto2} className="logo react" alt="React logo" />
        </a>
        <a href="https://www.corinthians.com.br/" target="_blank">
          <img src={vfoto3} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Turma 3AN + React</h1>

    </>
  )
}

export default App
