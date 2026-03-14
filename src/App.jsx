import { pdfdata } from './pdfData'
import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Home from './Home'
import DocumentPage from './DocumentPage'
import { useEffect } from 'react';

function App() {
  const navigate = useNavigate();
  console.log(pdfdata.chunks)
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path={'/pdfpage'} element={<DocumentPage/>}/>
      </Routes>      
    </>
  )
}

export default App
