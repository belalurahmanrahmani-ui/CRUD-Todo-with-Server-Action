import React from 'react'
import About from './About'
import Image from 'next/image'
const Hero = () => {
  return (
    <div id='hero' className='flex w-full h-screen mb-9 relative container'>
        <div className='md:w-92 w-56 h-56 md:h-92 animate-pulse bg-gradient-to-b from-[#2e69ff86] via-[rgb(38,99,255)] to-[#336dff94]  opacity-35 ml-10 md:ml-60 mt-40 rounded-full '></div>
        <div className='w-full h-full glass absolute flex items-center  flex-col'>
          <div className='flex flex-col  items-center mt-32 md:mt-5  md:w-3xl mx-auto '>
            <Image src={'/hr.jpg'}width={200} height={200} alt='This is my Hero Image' className='animate-fade-in animation-delay-100 rounded-full shadow-2xl shadow-sky-700'></Image>
            <h1 className='animate-fade-in animation-delay-200 text-4xl md:text-6xl mt-9 text-white font-bold'>HI,I'm <span className='text-sky-500 '>Belal</span></h1>
            <p className='animate-fade-in animation-delay-300 text-white text-2xl md:text-3xl mt-1 -tracking-tight leading-relaxed'>i'm a <span className='text-sky-500'> Web Developer</span></p>
            <p className='animate-fade-in sm-px-16  animation-delay-400 text-white/70 text-sm p-5 mt-3 md:mt-6 text-center leading-relaxed max-w-2xl mx-auto font-serif tracking-wider'>
              I specialize in developing modern,responsive web application with Next.js, React, and Modern JavaScript, with strong focus on performance and user experience.</p>
            <div className='md:mt-7 mt-3 flex gap-3 animate-fade-in animation-delay-500 '>
              <button className='bg-linear-to-r from-[#1255ff] to-[#4b78eb] text-white py-2 px-5 rounded-full'>View my work</button>
              <button className='py-2 px-5 rounded-full border border-white/40 text-white hover:bg-gradient-to-r from-[#1255ff] to-[#4b78eb]'>Download CV</button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Hero