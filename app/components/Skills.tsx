import { WandSparklesIcon } from 'lucide-react'
import React from 'react'
import SkillsCart from './SkillsCart'
const skills:my[] =[
    {id:1,img:"/skills/html.png",title:"HTML",proficiency:"Proficiency",qty:90,color:"orang"},
    {id:2,img:"/skills/css.png",title:"CSS",proficiency:"Proficiency",qty:85,color:"blue"},
    {id:3,img:"/skills/js.png",title:"JavaScript",proficiency:"Proficiency",qty:70,color:"yellow"},
    {id:3,img:"/skills/reactjs.png",title:"React.js",proficiency:"Proficiency",qty:80,color:"blu"},
    {id:3,img:"/skills/Next_JS.png",title:"Next.js",proficiency:"Proficiency",qty:75,color:"orang"},
    {id:3,img:"/skills/tailwind.png",title:"Tailwind CSS",proficiency:"Proficiency",qty:90,color:"blue"},
    {id:3,img:"/skills/vite.png",title:"Vite",proficiency:"Proficiency",qty:60,color:"tailwind"},
    {id:3,img:"/skills/boot.png",title:"Bootstrap",proficiency:"Proficiency",qty:60,color:"blue"},
]
export interface my{
    id:number;
    img:string;
    title:string;
    proficiency:string;
    qty:number;
    color:string;
}
const Skills = () => {
  return (
    <div id='skill'className='relative w-full h-full mt-20 sm:mt-0 md:mt-0 lg:mt-20'>
        <div className='md:w-92 h-52 w-52 md:h-92 animate-pulse bg-linear-to-b from-[#2e69ff5b]  via-[rgb(55,112,255)] to-[#336dff70] absolute -z-50  opacity-35 top-90 md:ml-32   md:left-56 md:top-44 rounded-full '></div>
          <div  className='glass w-full h-full '>
            <div className='flex flex-col w-10/12 mx-auto mt-14 items-center text-white'>
                <h1 className='md:text-4xl text-2xl text-white font-bold'>My <span className='text-sky-500'>Skills</span> </h1>
                <p className='mt-5 text-center text-white/70'>I'm passionate web developer with over one year of experience creating modern,responsive web applications .
                    I specialize in frontend development using cutting-edge technologies to deliver exceptional user experience.
                </p>
                <div className='grid grid-cols-2 w-full md:grid-cols-3 lg:grid-cols-4 gap-3 mt-14'>
                    {skills.map((item)=>(
                        <SkillsCart key={item.id} {...item} />
                    ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Skills