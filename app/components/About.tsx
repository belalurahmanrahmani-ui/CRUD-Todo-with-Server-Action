import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
const About = () => {
  return (
    <div  id='about'  className='w-full h-full   text-center relative '>
        <div className='md:w-92 w-56 h-56 md:h-92 animate-float bg-linear-to-b from-[#2e69ff86]  via-[rgb(38,99,255)] to-[#336dff94] absolute -z-50  opacity-35 top-90 md:ml-32  md:right-10 md:top-10 rounded-full '></div>
        <div className='w-40 h-40 animate-float bg-linear-to-b from-[#2e69ff86]  via-[rgb(38,99,255)] to-[#336dff94] absolute -z-50  opacity-35 md:ml-64  md:left-30 top-10 right-10 md:top-60 rounded-full '></div>
      <div  className='glass w-full h-full grid lg:grid-cols-2 '>
      <div className='relative' >
        <Image src={"/BelalH.JPG"}alt='This is my image' width={300} height={400} 
        className='mx-auto mt-20 rounded-2xl '
        />
        <span className='glass-strong w-44 animate-float h-14 rounded-full absolute right-2 md:right-30 bottom-1 md:bottom-16 items-center justify-center gap-2 text-white/80 flex  px-1 text-sm'>
        <span className='w-2.5 h-2.5 animate-pulse bg-green-400 rounded-full'></span>
        available for work 
        </span>
      </div>
      <div className='flex flex-col  items-center justify-center mt-9 '>
        <h1 className='text-3xl font-bold text-white '><span className='text-sky-500'>About</span> Me </h1>
          <div className='w-full px-2 flex justify-center'>
            <p className='text-white/70 mt-10 md:mr-10 max-w-lg leading-relaxed text-sm  p-8   font-thin'>
            I'm a passionate Front-End Developer with a strong interest in building modern,responsive,and user-friendly web applications.
            I have experience working with HTML,CSS,JavaScript,React, and Next.js, and i enjoy transforming ideas into clean,
            functional digital products.
            I'm continuously learning and improving my skills,with a current focus on becoming a full-stack developer .
            <br />My goal is to create impactful web experiences that combine performance,usability,and modern design.
          </p>
          </div>
          <div className='mt-9'>
            <Link href="/about"><button className='bg-linear-to-r from-[#1255ff] to-[#4b78eb] text-white py-2 px-5 rounded-full'>More About Me</button></Link>
          </div>
      </div>
    </div>
    </div>
  )
}

export default About