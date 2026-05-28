import Navbar from './Navbar'
import Footer from './footer'
import Home from './components/pages/pages/Home'
import Product from './components/pages/pages/product'
import About from './components/pages/pages/about'
import { Route, Routes } from 'react-router-dom'
import NotFound from './notfound'
import Mens from './mens'
import Womens from './womens'
import Courses from './components/pages/pages/courses'
import CourseDetail from './components/pages/pages/coursedeatil'


const App = () => {
  return (
    <div className='flex min-h-screen flex-col bg-black text-white'>
      <Navbar />
      <main className='flex-1'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/products' element={<Product />} />
          <Route path='/mens' element={<Mens />} />
          <Route path='/womens' element={<Womens />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/courses/:id' element={<CourseDetail />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
