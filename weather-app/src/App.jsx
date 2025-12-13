import './App.css'
import Home from './pages/Home'
import Comparision from './pages/Comparision'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/comparision' element={<Comparision/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
