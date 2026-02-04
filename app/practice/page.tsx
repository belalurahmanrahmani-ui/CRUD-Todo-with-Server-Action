// "use client"
// import {addUser, deleteUser, getUser } from '../actions'
// import React, { useState } from 'react'

// const Login = () => {
//   const [name , setName] = useState("")
//   const [users, setUsers] = useState([])

//   const handleAdd = async()=>{
//     await addUser(name)
//     setName("")
//     getUser()
//   }

//   const handleLoad = async ()=>{
//     const data:any = await getUser()
//     setUsers(data);
//   }
//   const handleDelete = async (name:string)=>{
//     await deleteUser(name)
//     getUser()
//   }
//   const handleUpdate = async()=>{

//   }
//   return (
//     <div className='w-full'>
//       <div className='p-9 mx-auto mt-10 flex gap-3'>
//         <input type="text"
//           value={name}
//           onChange={(e)=>setName(e.target.value)}
//           placeholder='enter your name'
//           className='border rounded-2xl m-2 p-2 '
//         />

//         <button onClick={handleAdd} className=' font-bold text-2xl px-4 bg-pink-500 rounded-2xl text-white/80 '>Add</button>
//         <button onClick={handleLoad} className=' font-bold text-2xl px-5 bg-pink-500 rounded-2xl text-white/80 '>Load</button>
//       </div>
//       <div className='w-full'>
//         <ul className='p-9 mx-auto mt-10 flex flex-col gap-3 border'>
//           {
//             users.map((u,i)=>(
//               <li key={i}>{u}
//                 <button onClick={()=>handleDelete(u)}>❌</button>
//                 <button onClick={()=>handleUpdate(u)}>✏️</button>
//               </li>
//             ))
//           }
//         </ul>
//       </div>
//     </div>
//   )
// }

// export default Login




// "use client"

// import { useState } from "react";
import {
  addUser,
  getUsers,
  deleteUser,
  updateUser
} from "../actions";

// export default function Home(){

//   const [name,setName] = useState("");
//   const [users,setUsers] = useState([]);

//   const handleAdd = async ()=>{
//     await addUser(name);
//     setName("");
//     loadUsers();
//   }

//   const loadUsers = async ()=>{
//     const data:any = await getUsers();
//     setUsers(data);
//   }

//   const handleDelete = async (name:any)=>{
//     await deleteUser(name);
//     loadUsers();
//   }

//   const handleUpdate = async (oldName:any)=>{
//     const newName = prompt("Enter new name");
//     if(!newName) return;

//     await updateUser(oldName,newName);
//     loadUsers();
//   }

//   return(
//     <div>

//       <input 
//         value={name}
//         onChange={e=>setName(e.target.value)}
//         placeholder="Enter name"
//       />

//       <button onClick={handleAdd}>Add</button>

//       <ul>
//         {users.map((u,i)=>(
//           <li key={i} style={{display:"flex",gap:"10px"}}>
//             {u}

//             <button onClick={()=>handleDelete(u)}>❌</button>

//             <button onClick={()=>handleUpdate(u)}>✏️</button>
//           </li>
//         ))}
//       </ul>

//     </div>
//   )
// }


"use client"

import React, { useState } from 'react'

const Login = () => {
  const [name , setName] = useState("")
  const [users , setUsers] = useState([])

 const handleAdd = async ()=>{
  await addUser(name);
  setName("")
  loadUsers();
  }

  const loadUsers = async ()=>{
    const data:any = await getUsers();
    setUsers(data)

  }
  const handleDelete = async (name) =>{
    await deleteUser(name);
    loadUsers();
  }

  const handleUpdate = async (oldName) =>{
    const newName = prompt("Enter new name");
    if(!newName) return 
    await updateUser(oldName,newName)
    loadUsers();

  }
  return (
    <div>
      <h1> Fore Practice</h1>
      <input type="text"
      value={name}
      onChange={(e)=> setName(e.target.value)}
      placeholder=" enter your name"
      />
      <button onClick={loadUsers}> Add </button>

      <ul>
        {users.map((i,u)=>(
          <li key={i}>{u}
          <button>X</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Login