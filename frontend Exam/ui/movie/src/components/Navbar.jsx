import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-stone-700 flex justify-end text-white p-5'>
            <Link to='/' className='hover:underline px-3'>Home</Link>
            <Link to='/addMovie' className='hover:underline px-3'>Add Movie</Link>

    </div>
  )
}

export default Navbar