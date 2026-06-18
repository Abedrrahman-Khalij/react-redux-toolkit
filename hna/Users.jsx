import { useSelector, useDispatch } from "react-redux"
import { modifier, supprimer } from "./UserSlice"
import { Link } from "react-router-dom"

export default function Users() {
    const user = useSelector(state => state.users)
    const dispatch = useDispatch()
    return (
        <table border="1" cellPadding="5">
            <thead>
                <tr>
                    <th>name</th>
                    <th>username</th>
                    <th>email</th>
                    <th>action</th>
                </tr>
            </thead>
            <tbody>
                {
                    user.map((e) => {
                        return (
                            <tr key={e.id}>
                                <td>{e.name}</td>
                                <td>{e.username}</td>
                                <td>{e.email}</td>
                                <td><button onClick={() => dispatch(supprimer(e.id))}>supprimer</button> <Link to={`/Modifier/${e.id}`}>modifier</Link></td>
                            </tr>
                        )
                    })
                }
            </tbody>

        </table>
    )
}
