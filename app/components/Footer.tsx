"use client"
import { Facebook, FacebookIcon, Github, Instagram, Linkedin, LinkedinIcon, Twitter } from 'lucide-react'
import React from 'react'
const Footer = () => {
  return (
    <div className='w-full  h-full flex justify-center items-center gap-4 p-4 mt-9 flex-col'>
        <h1 className='text-3xl text-sky-500 font-bold font-serif'>Belal</h1>
        <p className="text-sm text-white/70 leading-6 text-center px-3">
            Front-End Developer passionate about building modern,
            responsive, and user-friendly web applications.
          </p>
        <div className='flex gap-4'>
            <a href={'#hero'} className='transition-all ease-in  hover:border-b border-sky-500 pb-1 text-white/60  hover:text-white'>Home</a>
            <a href={'#about'}className='transition-all ease-in  hover:border-b border-sky-500 pb-1 text-white/60  hover:text-white'>About</a>
            <a href={'#skill'}className='transition-all ease-in  hover:border-b border-sky-500 pb-1 text-white/60  hover:text-white'>Skills</a>
            <a href={'#project'}className='transition-all ease-in  hover:border-b border-sky-500 pb-1 text-white/60  hover:text-white'>Project</a>
            <a href={'#contact'}className='transition-all ease-in  hover:border-b border-sky-500 pb-1 text-white/60  hover:text-white'>Cotact</a>

        </div>
        <div className='flex gap-4'>
            <FacebookIcon size={30} className='bg-white rounded-full p-1 transition-colors ease-in hover:text-white hover:bg-blue-500 ' />
            <Twitter size={30} className='bg-white rounded-full p-1 transition-colors ease-in hover:text-white hover:bg-sky-500 ' />
            <LinkedinIcon size={30} className='bg-white rounded-full transition-colors ease-in p-1 hover:text-white hover:bg-sky-500 ' />
            <Github size={30} className='bg-white rounded-full transition-colors ease-in p-1 hover:text-white hover:bg-sky-500 ' />
        </div>
        <div className="text-center text-sm text-white/50 border-t border-white/10 py-4">
        © {new Date().getFullYear()} Bilal — All rights reserved.
      </div>
    </div>
  )
}

export default Footer
