import { BrowserRouter, Route, Routes, Link } from "react-router-dom"
import Users from "./Users"
import AjouterUser from "./AjouterUser"
import ModifierUser from "./ModifierUser"

export default function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link style={{margin:"10px"}} to={"/"}>All users</Link>
                <Link to={"/ajouter"}>ajouter</Link>

            </nav>
            <Routes>
                <Route path="/" element={<Users />}></Route>
                <Route path="/ajouter" element={<AjouterUser />}></Route>
                <Route path="/Modifier/:id" element={<ModifierUser />}></Route>
            </Routes>


        </BrowserRouter>
    )
}
