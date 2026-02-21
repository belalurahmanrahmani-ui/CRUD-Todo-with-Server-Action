import { ArrowLeftCircle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const AboutMe = () => {
  return (
    <div className='text-white  w-full h-screen flex flex-col items-center justify-center'>
        <div className='md:w-3xl  glass-strong border border-white/10 py-9 px-4 rounded-2xl flex flex-col justify-center items-center'> 
        <h1 className='text-2xl font-bold my-7'>My <span className='text-sky-500'>Journey</span></h1>
            <p className='text-center px-3 mb-9'>
I am a dedicated Front-End Developer with a strong passion for creating modern, scalable, and high-performance web applications.
My expertise lies in building responsive and user-centered interfaces using HTML, CSS, JavaScript, React, and Next.js, with a focus on clean architecture and maintainable code.

Throughout my learning journey, I have developed a solid understanding of web fundamentals, component-based design, and best practices for performance and accessibility.
I enjoy transforming complex ideas into intuitive digital experiences that are both visually appealing and functionally reliable.

I am a continuous learner who actively seeks to improve technical and problem-solving skills.
Currently, I am expanding my knowledge toward full-stack development, exploring backend concepts and modern development workflows to gain a deeper understanding of building complete web solutions.

I am particularly interested in working on meaningful projects where I can contribute to building impactful products, collaborate with other developers, and grow in a professional environment.
My long-term goal is to become a well-rounded full-stack developer capable of designing and delivering robust, end-to-end web applications that provide real value to users and businesses.
        </p>
        <Link href={'/'}><button className='bg-linear-to-r flex gap-2 from-[#1255ff] to-[#4b78eb] text-white py-2 px-5 rounded-full'><ArrowLeftCircle  width={20} size={20}/>back</button></Link>
        </div>
    </div>
  )
}

export default AboutMe