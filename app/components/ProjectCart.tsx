import React from 'react'
import Image from 'next/image'
import { typ } from './Project'
const ProjectCart = ({title,img,des,use,}:typ) => {
   use.map((item)=>{
    console.log(item)
   })
  return (
    <div className='lg:w-90 w-80 rounded-2xl glass-strong border border-white/20 hover:scale-[1.02] transition duration-300'>
        <div>
            <Image src={img}width={300} height={100} alt='My Project Image'
                className='w-full rounded-t-2xl'></Image>
        </div>
        <div className='p-3 '>
                <h1 className='text-white font-bold text-xl'>{title}</h1>
                <p className='text-white/50 text-sm my-3'>{des}</p>
                <div className='flex justify-start gap-3'>
                    {use.map(item =>(
                        <span className='py-1 text-sky-500 glass text-sm px-3 rounded-full border border-white/10'>{item}</span>
                    ))}
                  
                </div>
        </div>
    </div>
  )
}

export default ProjectCart