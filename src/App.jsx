import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Form from './components/Form'
import Form2 from './components/Form2'
import Form3 from './components/Form3'
import Form4 from './components/Form4'
import Project1 from './components/Project1'
import Project2 from './components/Project2'
import Template from './components/Template'
import { Route, Routes, BrowserRouter } from 'react-router-dom';

function App() {

  return (
    <>
      	<BrowserRouter>
          <Routes>
            <Route path="/" element={<Form />}></Route>
            <Route path="/next" element={<Form2 />}></Route>
            <Route path="/hsc" element={<Form3 />}></Route>
            <Route path="/ssc" element={<Form4 />}></Route>
            <Route path="/project1" element={<Project1 />}></Route>
            <Route path="/project2" element={<Project2 />}></Route>
            <Route path="/submission" element={<Template />}></Route>
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
