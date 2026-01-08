
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Reg from './pages/Reg';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import Suc from './pages/Suc';

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Reg/>}/>
      <Route path='/suc' element={<Suc/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
