import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <nav className='w-full flex items-center justify-between gap-2'>
        <div className='ml-10 py-3'>
            <h1 className='text-2xl font-bold'>Logo</h1>
        </div>
        <div className='mr-16 flex gap-16 py-3'>
            <Link href={"/"} className='text-white/80 hover:text-white '>Home</Link>
            <Link href={"/about"} className='text-white/80 hover:text-white '>About</Link>
            <Link href={"/blog"} className='text-white/80 hover:text-white '>Blog</Link>
            <Link href={"/contact"} className='text-white/80 hover:text-white '>Contact</Link>
        </div>
    </nav>
  )
}

export default Navbar