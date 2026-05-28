import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex py-4 px-8 bg-pink-200 text-black justify-between items-center min-h-20'>
      <h2 className='text-xl font-bold'>smarty.com</h2>
      <div className='flex gap-10'>
        <Link className='text-lg font-medium' to='/'>Home</Link>
        <Link className='text-lg font-medium' to='/about'>About</Link>
        <Link className='text-lg font-medium' to='/products'>Products</Link>
        <Link className='text-lg font-medium' to='/womens'>Womens Collection</Link>
        <Link className='text-lg font-medium' to='/mens'>Mens Collection</Link>
        <Link className='text-lg font-medium' to='/courses'>Courses</Link>
      </div>
    </div>
  )
}

export default Navbar
