import React from 'react'
import Header from './Components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Services from './Pages/Services/Services'
import Blog from './Pages/Blog/Blog'
import Footer from './Components/Footer'
import Trekkingdetails from './Pages/Services/Trek/Trekkingdetails'
import Trekking from './Pages/Services/Trek/Trekking'
import GroupTrips from './Pages/Services/Group/GroupTrips'
import BlogDetails from './Pages/Blog/BlogDetails'
import Login from './Pages/Login/Login'
import AdminLogin from './Pages/Login/AdminLogin'
import UserLogin from './Pages/Login/UserLogin'
import ContactPage from './Pages/Contact/ContactPage'

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<Services />} />
        <Route path='/services/trek/trekking' element={<Trekking />} />
        <Route path='/services/trek/trekkingdetails/:id' element={<Trekkingdetails />} />
        <Route path='/services/group/grouptrip' element={<GroupTrips />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/blog/blogdetails/:id' element={<BlogDetails />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login/admin" element={<AdminLogin />} />
        <Route path="/login/user" element={<UserLogin />} />
        <Route path='/login' element={<Login />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
