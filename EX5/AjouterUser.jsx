import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ajouter } from "./usersSlice";
import { useNavigate } from "react-router-dom";

export default function AjouterUser() {
    const users = useSelector(state => state.users);
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    function ajouter_user(e) {
        e.preventDefault();
        const lastId = users.length ? users[users.length - 1].id + 1 : 1;
        dispatch(ajouter({ id: lastId, name, username, email }));
        navigate("/");
    }

    return (
        <form onSubmit={ajouter_user}>
            <input type="text" placeholder="Nom" value={name} onChange={e => setName(e.target.value)} />
            <input type="text" placeholder="Nom d'utilisateur" value={username} onChange={e => setUsername(e.target.value)} />
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <button type="submit">Ajouter</button>
        </form>
    );
}
