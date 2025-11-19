import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import HomePage from './HomePage'
import AddPage from './AddPage'
import EditPage from './EditPage'
import ViewOne from './ViewOne'
function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/add' element={<AddPage/>}></Route>
        <Route path='/edit/:id' element={<EditPage/>}></Route>
        <Route path='/viewone/:id' element={<ViewOne/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
