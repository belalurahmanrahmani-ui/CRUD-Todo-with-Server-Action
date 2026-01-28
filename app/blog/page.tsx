import React from 'react'
import Link from 'next/link'
const products = [
  {title:"Laptop",slug:"laptop"},
  {title:"I Phone 17 pro max",slug:"iphone"},
  {title:"S45 Ultra",slug:"ultra"},
  {title:"Vivo S60",slug:"vivo"},
]
const Blog = () => {
  return (
    <div className='w-full  md:h-100 flex flex-col  p-9'>
      <h1 className='text-3xl font-bold mx-auto'>Your Products</h1>

       <div className=' grid sm:grid-cols-2 grid-cols-1 md:grid-cols-4  mx-auto w-full  md:justify-evenly'>
         {products.map((product)=>(
          <div key={product.slug} className='flex  p-3 w-60 flex-col items-center mx-auto bg-slate-950 rounded-2xl my-10 py-15 '>
              <p>{product.title}</p>
              <Link href={`/blog/${product.slug}`}><button className='py-2 px-4 bg-teal-500 shadow shadow-teal-400/40 rounded-xl my-3 cursor-pointer'>View Detail</button></Link>
          </div>
        ))}
       </div>

    </div>
  )
}

export default Blog
