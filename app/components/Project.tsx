import React from 'react'
import Image from 'next/image'
import ProjectCart from './ProjectCart'
export interface typ {
  id: number;
  title: string;
  img: string;
  des: string;
  use: string[];
}

const projects: typ[] = [
  {
    id: 1,
    title: "Expense Tracker",
    img: "/projects/Dashboard.png",
    des: "A modern expense tracker application that helps users manage their income and expenses, visualize spending, and plan their financial future.",
    use: ["React", "Tailwind", "NextJS"],
  },
  {
    id: 2,
    title: "Student Management System",
    img: "/projects/Education.png",
    des: "A web app for managing student records, including adding, updating, and tracking student information in an organized dashboard.",
    use: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "Hair Cut Website",
    img: "/projects/Heir.png",
    des: "A responsive barbershop website showcasing services, pricing, and booking information with a clean and modern UI.",
    use: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 4,
    title: "Zomato Restaurant",
    img: "/projects/Rasturant.png",
    des: "A restaurant listing interface inspired by Zomato, allowing users to explore menus, restaurants, and food categories.",
    use: ["React", "Tailwind", "JavaScript"],
  },
  {
    id: 5,
    title: "Advance CRUD App",
    img: "/projects/Todo.png",
    des: "An advanced CRUD application that allows users to create, edit, delete, and manage data with persistent local storage.",
    use: ["React", "CSS", "Local Storage"],
  },
  {
    id: 6,
    title: "Advance Todo App",
    img: "/projects/todo.png",
    des: "A feature-rich todo application with task management, status tracking, and local storage for saving tasks offline.",
    use: ["React", "Tailwind", "Local Storage"],
  },
];
const Project = () => {
  return (
    <div id='project' className=' w-full h-full relative mt-20'>
        <div className='w-80 h-80 rounded-full bg-linear-to-b opacity-35 from-cyan-800 absolute animate-float top-32 right-24 -z-50 via-cyan-400 to-cyan-900'></div>
        <div className='w-40 h-40 rounded-full bg-linear-to-b opacity-35 from-cyan-800 absolute animate-float left-20 bottom-32 -z-50 via-cyan-400 to-cyan-900'></div>
        <div className='w-full h-full glass flex flex-col items-center justify-center'>
            <h1 className='text-3xl font-bold text-white text-center mt-3'>My <span className='text-sky-500'>Projects</span></h1>
            <p className='text-white/50 text-sm text-center mt-2 mb-9'>A Collection of my recent projects</p>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 md:ml-20 gap-4 '>
            {projects.map(item =>(
            <ProjectCart {...item} />
            ))}
          </div>
        </div>
    </div>
  )
}

export default Project