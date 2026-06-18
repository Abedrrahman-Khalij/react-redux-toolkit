import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { modifier } from "./usersSlice";

export default function ModifierUser() {
    const { id } = useParams();
    const user = useSelector(state => state.users.find(u => u.id === parseInt(id)));
    const [name, setName] = useState(user.name);
    const [username, setUsername] = useState(user.username);
    const [email, setEmail] = useState(user.email);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    function modifier_user(e) {
        e.preventDefault();
        dispatch(modifier({ id:user.id, name, username, email }));
        navigate("/");
    }

    return (
        <form onSubmit={modifier_user}>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
            <button type="submit">Modifier</button>
        </form>
    );
}
