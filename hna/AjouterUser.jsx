import { ajouter } from "./UserSlice"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
export default function AjouterUser() {
    const [name, setname] = useState(null)
    const [username, setusername] = useState(null)
    const [email, setemail] = useState(null)
    const users = useSelector(state => state.users)
    const dispatch = useDispatch()
    const naviget = useNavigate()
    function add(e) {
        e.preventDefault()
        const lastid = users.length ? users[users.length - 1].id + 1 : 1
        dispatch(ajouter({ id: lastid, name, username, email }))
        naviget("/")
    }
    return (
        <form onSubmit={add}>
            <input type="text" placeholder="name" onChange={(e) => setname(e.target.value)} />
            <input type="text" placeholder="usename" onChange={(e) => setusername(e.target.value)} />
            <input type="email" placeholder="email" onChange={(e) => setemail(e.target.value)} />
            <button >add</button>

        </form>
    )
}
