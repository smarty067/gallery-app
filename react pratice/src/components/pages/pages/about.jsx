import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate = useNavigate()
   
    const btnclicked = () => {
      navigate('/')
    }



  return (
    <section className='px-8 py-16'>
      <button onClick={btnclicked} className='bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-purple-600 mb-4 active:scale-95 cursor-pointer '>Return to Home page</button>
      <h1 className='text-4xl font-bold'>About Page</h1>
      
    </section>
  )
}

export default About
