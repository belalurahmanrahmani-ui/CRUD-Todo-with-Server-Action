import React from 'react'
import Image from'next/image'
const AboutPage = () => {
  return (
    <div className='w-full h-full  md:h-[25rem] grid grid-cols-1 md:grid-cols-2 mx-auto mt-10 mb-4'>
        <div className=' '>
            <Image src={"/herro.jpg"}
            alt='Her image'
            className=' mx-auto rounded-2xl '
            width={300}
            height={100}
            />
        </div>
        <div className='flex flex-col items-center md:items-start'>
            <h1 className='text-white font-bold text-3xl  my-4 '>Iam Belal <span className='text-pink-500'>Dev</span></h1>
            <p className='text-white/70'>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Non, similique ea voluptate iure dolorum ipsum hic deleniti.<br></br> Illum alias suscipit odit modi accusantium officiis, <br />pariatur architecto rerum quod, maxime quibusdam.</p>
        </div>
    </div>
  )
}

export default AboutPage