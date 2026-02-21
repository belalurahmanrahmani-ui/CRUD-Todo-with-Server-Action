"use client"
import {House,Mail ,BriefcaseBusiness,GraduationCap,User,UserStarIcon, FolderClosed, Contact, UserCircle}from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const Navbar = () => {
 
  return(
    <nav  className='w-full flex items-center justify-center'>
        <div className='flex top-4  md:flex-col
      gap-6 p-1 rounded-full z-50 md:top-42 md:left-6 
      glass-strong fixed shadows'>

        <a href={'#hero'} className='transition-all ease-in  text-white/60  hover:bg-sky-500 rounded-full p-2 hover:shadow-lg hover:text-white shadow-sky-600'><House   size={20}  /></a>
        <a href={'#about'}className='text-white/60  hover:bg-sky-500 rounded-full p-2 hover:shadow-lg hover:text-white shadow-sky-600'>< GraduationCap  size={20} /></a>
        <a href={'#skill'}className='text-white/60  hover:bg-sky-500 rounded-full p-2 hover:shadow-lg hover:text-white shadow-sky-600'>< BriefcaseBusiness  size={20} /></a>
        <a href={'#project'}className='text-white/60  hover:bg-sky-500 rounded-full p-2 hover:shadow-lg hover:text-white shadow-sky-600'>< FolderClosed  size={20} /></a>
        <a href={'#contact'}className='text-white/60  hover:bg-sky-500 rounded-full p-2 hover:shadow-lg hover:text-white shadow-sky-600'>< UserCircle  size={20} /></a>
        </div>
    </nav>
  )
}

export default Navbar