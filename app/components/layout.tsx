import React from 'react'
import Navbar from './Navbar';
interface ILayoutProp{
    children:React.ReactNode;
}
const  Layout = ({children}:ILayoutProp) => {
  return (
    <div>
        <Navbar/>
        {children}
        </div>
  )
}

export default Layout