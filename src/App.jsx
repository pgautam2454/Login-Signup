import './App.css'
import { BrowserRouter, Routes, Router, Route } from 'react-router-dom'
import Register from './layouts/Register'
import Login from './layouts/Login'
function App() {

  return (
    <div className=' w-full h-screen bg'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
