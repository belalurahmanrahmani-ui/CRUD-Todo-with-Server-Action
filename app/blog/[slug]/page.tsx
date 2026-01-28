import React from 'react'
import Link from 'next/link'
import NotFount from '../not-found' 
const products = [
  {title:"Laptop",slug:"laptop",detail:"this is one of the best product of our company id you want to buy it that will be amazing this is one of the best product of our company id you want to buy it that will be amazing"},
  {title:"I Phone 17 pro max",slug:"iphone",detail:"this is one of the best product of our company id you want to buy it that will be amazing this is one of the best product of our company id you want to buy it that will be amazing"},
  {title:"S45 Ultra",slug:"ultra",detail:"this is one of the best product of our company id you want to buy it that will be amazing this is one of the best product of our company id you want to buy it that will be amazing"},
  {title:"Vivo S60",slug:"vivo",detail:"this is one of the best product of our company id you want to buy it that will be amazing this is one of the best product of our company id you want to buy it that will be amazing"},
]

type paramsType={
  params: Promise<{slug:string}>
  
}
const  BlogDetail = async ({params}:paramsType) => {
  const {slug} = await params
  const product = products.find((p)=> p.slug === slug)
  if(!product) return <NotFount />
  return (
    <div className='w-full h-100 p-14'>
      <div className='w-10/12 h-72 rounded-2xl p-8 flex flex-col justify-between bg-gray-900'>
      <h1 className='text-2xl font-bold my-3'>{product.title}</h1>
      <h3 className='text-white/80 '>{product.detail}</h3>
      <Link href={"/blog"}><button  className='py-2 px-4 bg-teal-500 shadow shadow-teal-400/40 
       rounded-xl my-3 cursor-pointer'>Back to Product list </button></Link>
    </div>
    </div>
  )
}

export default BlogDetail
