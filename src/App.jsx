import React from 'react'
import {Route, Routes, Link} from 'react-router-dom'
import Home from './pages/home'
import Recipes from './pages/food'
import Users from './pages/user'
import NotFound from './static/notFound'

const App = () => {
  return (
    <>
    <Link to={'/'}>Home</Link>
    <Link to={'/products'}>Products</Link>
    <Link to={'/recipes'}>Recipes</Link>
    <Link to={'/users'}>Users</Link>

    <Routes>
      <Route path='/products' element={<Home/>}></Route>
      <Route path='/recipes' element={<Recipes/>}></Route>
      <Route path='/users' element={<Users/>}></Route>
      <Route path='*' element={<NotFound/>}></Route>
    </Routes>
    </>
  )
}

export default App