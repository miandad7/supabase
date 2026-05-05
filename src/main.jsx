import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Loigin from './pages/Loigin.jsx'
import Navbar from './components/Navbar.jsx'
import Todo from './pages/Todo.jsx'


createRoot(document.getElementById('root')).render(
<BrowserRouter>
<Navbar/>
<Routes>
  <Route path='/' elemen={<Home/>}/>
  <Route path='/register' element={<Register/>}/>
  <Route path='/login' element={<Loigin/>} />
  <Route path={'/navbar'} element={<Navbar/>}/>
  <Route path={'/todo'} element={<Todo/>}/>
</Routes>
</BrowserRouter>


)
