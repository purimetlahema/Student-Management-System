import React from 'react'
import Nav from './components/Nav'
import Home from './components/Home'
import AddStudent from './components/AddStudent'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import ViewStudent from './components/ViewStudent'
import UpdateStudent from './components/UpdateStudent'

const App = () => {
  return (
    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/addstudent' element={<AddStudent/>}/>
      <Route path='/viewstudent' element={<ViewStudent/>}/>
      <Route path='/updatestudent/:id' element= {<UpdateStudent/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
