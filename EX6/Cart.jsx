import { useSelector, useDispatch } from "react-redux";
import { mettreAJourQuantite, supprimer, appliquerCode } from "./cartSlice";
import { useState } from "react";

export default function Cart() {
    const cartItems = useSelector(state => state.cartItems);
    const discount = useSelector(state => state.discount);
    const dispatch = useDispatch();

    const [code, setCode] = useState("");

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const totalAvecReduction = total * (1 - discount);

    return (
        <div>
            <h2>Panier</h2>
            {cartItems.length === 0 ? (
                <p>Le panier est vide</p>
            ) : (
                <table border="1" cellPadding="5">
                    <thead>
                        <tr>
                            <th>Produit</th>
                            <th>Prix</th>
                            <th>Quantité</th>
                            <th>Total</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map(item => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.price} DH</td>
                                <td>
                                    <input 
                                        type="number" 
                                        value={item.quantity} 
                                        min="1"
                                        onChange={e => dispatch(mettreAJourQuantite({ id: item.id, quantity: parseInt(e.target.value) }))}
                                    />
                                </td>
                                <td>{item.price * item.quantity} DH</td>
                                <td>
                                    <button onClick={() => dispatch(supprimer(item.id))}>Supprimer</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            
            <div style={{ marginTop: "10px" }}>
                <input type="text" placeholder="Code de réduction" value={code} onChange={e => setCode(e.target.value)} />
                <button onClick={() => dispatch(appliquerCode(code))}>Appliquer</button>
            </div>

            <h3>Total: {totalAvecReduction.toFixed(2)} DH {discount > 0 && <span>(Réduction appliquée)</span>}</h3>
        </div>
    );
}
