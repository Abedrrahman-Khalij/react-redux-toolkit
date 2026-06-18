import { useDispatch } from "react-redux";
import { ajouter } from "./cartSlice";
import { useState } from "react";

export default function AjouterProduit() {
    const dispatch = useDispatch();
    const [name, setName] = useState("");
    const [price, setPrice] = useState(0);
    const [quantity, setQuantity] = useState(1);

    function handleAjouter(e) {
        e.preventDefault();
        const id = Math.floor(Math.random() * 10000); 
        dispatch(ajouter({ id, name, price: parseFloat(price), quantity: parseInt(quantity) }));
        setName(""); setPrice(0); setQuantity(1);
    }

    return (
        <form onSubmit={handleAjouter}>
            <input type="text" placeholder="Nom du produit" value={name} onChange={e => setName(e.target.value)} required />
            <input type="number" placeholder="Prix" value={price} onChange={e => setPrice(e.target.value)} required />
            <input type="number" placeholder="Quantité" value={quantity} onChange={e => setQuantity(e.target.value)} required min="1" />
            <button type="submit">Ajouter au panier</button>
        </form>
    );
}
