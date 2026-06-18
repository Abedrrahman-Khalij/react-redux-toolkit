import { useDispatch, useSelector } from "react-redux";
import { supprimer } from "./usersSlice";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Users() {
    const users = useSelector(state => state.users);
    const dispatch = useDispatch();

    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5;

    const indexOfLast = currentPage * usersPerPage;
    const indexOfFirst = indexOfLast - usersPerPage;
    const currentUsers = users.slice(indexOfFirst, indexOfLast);

    const totalPages = Math.ceil(users.length / usersPerPage);

    return (
        <div>
            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Nom d'utilisateur</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {currentUsers.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>
                                <button onClick={() => dispatch(supprimer(user.id))}>Supprimer</button>
                                <Link to={`/modifier/${user.id}`}>Modifier</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={{ marginTop: "10px" }}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button key={page} onClick={() => setCurrentPage(page)} disabled={page === currentPage}>
                        {page}
                    </button>
                ))}
            </div>
        </div>
    );
}
