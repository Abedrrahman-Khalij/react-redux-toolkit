import React, { useState } from 'react'
import { modifier } from './UserSlice'
import { useDispatch,useSelector } from 'react-redux'
import { useNavigate ,useParams} from 'react-router-dom'

export default function ModifierUser() {
    const {id}=useParams()
const users=useSelector(state=>state.users.find(u=>u.id===parseInt(id)))
const[name,setname]=useState(users.name)
const[username,setusername]=useState(users.username)
const[email,setEmail]=useState(users.email)
const dispatch=useDispatch()
const navigate=useNavigate()
function update(e){
    e.preventDefault()
    console.log({id:users.id,name,username,email})
    dispatch(modifier({id:users.id,name,username,email}))
    navigate("/")
}
  return (
      <form onSubmit={update}>
            <input type="text" placeholder="name" value={name} onChange={(e) => setname(e.target.value)} />
            <input type="text" placeholder="usename"value={username} onChange={(e) => setusername(e.target.value)} />
            <input type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button >modifier</button>

        </form>
  )
}
