import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Users from "./Users";
import AjouterUser from "./AjouterUser";
import ModifierUser from "./ModifierUser";

export default function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Liste des utilisateurs</Link>
                <Link to="/ajouter">Ajouter un utilisateur</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Users />} />
                <Route path="/ajouter" element={<AjouterUser />} />
                <Route path="/modifier/:id" element={<ModifierUser />} />
            </Routes>
        </BrowserRouter>
    );
}
