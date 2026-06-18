import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Cart from "./Cart";
import AjouterProduit from "./AjouterProduit";

export default function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Panier</Link>
                <Link to="/ajouter">Ajouter produit</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Cart />} />
                <Route path="/ajouter" element={<AjouterProduit />} />
            </Routes>
        </BrowserRouter>
    );
}
