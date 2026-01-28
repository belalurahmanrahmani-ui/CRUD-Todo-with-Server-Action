import React from 'react'

const Contact = () => {
  return (
      <div className='w-full h-[26rem] flex items-center justify-center'>
      <form className='flex flex-col gap-2 w-72 h-80 rounded-2xl items-center bg-slate-950 pt-3'>
      <label htmlFor="" className='my-3 text-sm text-white/80 flex flex-col'>
        Name <input type="text"placeholder='Enter your name' className='border border-white/20 p-2  rounded mt-1' />
      </label>
      <label htmlFor=""  className='my-3 text-sm text-white/80 flex flex-col'>
        Password <input type="password"placeholder='Enter your Password'className='border border-white/20 p-2  rounded mt-1 ' />
      </label>
      <label htmlFor=""  className='my-3 text-sm text-white/80 flex flex-col '>
        Email <input type="email"placeholder='Enter your Email'className='border border-white/20 p-2  rounded mt-1 ' />
      </label>
    </form>
      </div>
  )
}

export default Contact