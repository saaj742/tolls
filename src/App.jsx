import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RootLayout from './Layout/RootLayout'
import { Routes,Route } from 'react-router-dom'

import Home from './Page/Home'
import About from './Page/About'
import Blug from './Page/Blug'
import Error from './Layout/Error'
import Jurnel from './Page/Jurnel'
import Contact from './Page/Contact'


 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blug" element={<Blug />} />
          <Route path="/jurnel" element={<Jurnel />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/*"element={<Error />} />
        </Route>
        
      </Routes>
    </>
  )
}

export default App
