import { LocateFixedIcon, LocateIcon, Mail, MapPin, Phone, Send } from 'lucide-react'
import React from 'react'

const Contact = () => {
  return (
    <div id='contact' className='w-full h-full mt-9'>
        <div className='w-full flex flex-col justify-center items-center'>
            <p className='text-sky-500 my-4'>GIT IN TOUCH</p>
            <h1 className='text-xl md:text-4xl font-bold text-sky-500'>Lets build <span className='text-white/90 italic font-serif font-normal'>something great.</span></h1>
            <p className='my-7 text-sm text-white/50 text-center px-4'>Have a project in mind? Let’s build something great together.</p>
        </div>
        <div className='grid lg:grid-cols-2 grid-cols-1 px-14'>
            <div className='w-full border border-sky-500/40 glass-strong rounded-xl p-5 mx-auto'>
                <form  className=''>
                    <label className='flex flex-col gap-2 text-white mt-5'>Name 
                        <input type="text"placeholder='Your Name' className='glasses-strong p-2 border border-white/10 outline-none text-white/40 o rounded-xl  focus:border-sky-400'/></label>
                    <label className='flex flex-col gap-2 text-white mt-5'>Email 
                        <input type="email"placeholder='Your Email' className='border border-white/10 glasses-strong p-2 text-white/40 outline-none rounded-xl focus:border-sky-400 '/></label>
                    <label className='flex flex-col gap-2 text-white mt-5'>Massage 
                        <textarea placeholder='Your Massage'className='border border-white/10 glasses-strong  p-2 text-white/30 outline-0 rounded-xl resize-none focus:border-sky-400 'rows={5} ></textarea></label>
                    <button className='w-full py-2 px-3 rounded-xl flex gap-3 items-center justify-center text-white mt-5 bg-sky-500 shadow-2xl shadow-sky-500/50'><Send />
                    Send Massage </button>
                </form>
            </div>

            <div className='flex flex-col justify-around w-full border border-sky-500/40 glass-strong rounded-xl p-5 mx-auto md:mt-0 md:ml-4 ml-0 mt-5'>
                <h1 className='my-6 text-xl md:text-2xl text-white/90 font-semibold '>Contact Information</h1>
                <div className=' flex gap-4 text-white cursor-pointer hover:bg-white/5 transition-all ease-in p-2 rounded-xl'>
                    <Mail width={40} className='text-sky-500/90 p-2 bg-sky-500/10 rounded-xl 'size={40}/>
                    <p className='text-sm md:text-xl overflow-hidden'>Email <br /> belalurahmanrahmani@gmail.com</p>
                </div>

                <div className=' flex gap-4 text-white cursor-pointer hover:bg-white/5 transition-all ease-in p-2 rounded-xl'>
                    <Phone width={40} className='text-sky-500/90 p-2 bg-sky-500/10 rounded-xl'size={40}/>
                    <p className='text-sm md:text-xl'>Phone <br />+93 773 805 761</p>
                </div>

                <div className=' flex gap-4 text-white cursor-pointer hover:bg-white/5 transition-all ease-in p-2 rounded-xl'>
                    <MapPin width={40} className='text-sky-500/90 p-2 bg-sky-500/10 rounded-xl'size={40}/>
                    <p className='text-sm md:text-xl'>Location <br /> Kabul afghanistan</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contact