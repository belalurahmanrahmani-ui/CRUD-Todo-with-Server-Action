import React from 'react'
import { my } from './Skills'
import Image from 'next/image'
const SkillsCart = ({id,img,title,proficiency,qty}:my) => {

    const color = title==="HTML"?"from-orange-500 to-orange-200":
                  title==="CSS"?"from-blue-600 to-blue-300":
                  title==="JavaScript"?"from-yellow-600 to-yellow-400":
                  title==="React.js"?"from-sky-600 to-sky-300":
                  title==="Next.js"?"from-fuchsia-700 to-fuchsia-300":
                  title==="Tailwind CSS"?"from-indigo-700 to-indigo-400":
                  title==="Vite"?"from-green-700 to-green-300":
                  "from-cyan-700 to-cyan-400"
  return (

    <div className='glasses sm:w-60 md:w-3xs rounded-2xl p-3 flex flex-col justify-center items-center border border-sky-500/20'>
            <div className='flex items-center justify-start gap-2 md:gap-9  w-full'>
                {/* <WandSparklesIcon />  */}
                <Image src={img} alt='this is my skills icon ' width={50}height={100} className='p-2 bg-black rounded'></Image>
                  <p className='text-sm md:text-2xl font-bold'>{title}</p>
            </div>
            <div className='w-full flex flex-col mt-3 md:mt-9'>
                <div className='flex w-full justify-between'>
                    <p className='text-sm text-white/80'>{proficiency}</p>
                     <p className='text-sm text-sky-500'>{qty}%</p>
               </div>
                <div>
                    <div className='w-full h-2 md:h-3 bg-gray-800 rounded-full relative mt-3'>
                        <div style={{width:`${qty}%`}} className={`h-2 md:h-3 bg-linear-to-r ${color} rounded-full absolute top-0`}></div>
                    </div>
                    <div className='w-1/2 h-1 mt-2 md:mt-8 bg-sky-500 rounded-full'></div>
                </div>
            </div>
        </div>
  )
}

export default SkillsCart