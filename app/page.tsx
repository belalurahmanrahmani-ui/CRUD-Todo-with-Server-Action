import {House,Mail ,BriefcaseBusiness,GraduationCap}from 'lucide-react'
import Hero from './components/Hero'
import About from './components/About'
import Project from './components/Project'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
const Home = () => {
  return (
    <main className='container  w-full h-full mx-auto'>
      <Hero/>
      <About />
      <Skills />
      <Project />
      <Contact />
      <Footer />
    </main >
  )
}
export default Home