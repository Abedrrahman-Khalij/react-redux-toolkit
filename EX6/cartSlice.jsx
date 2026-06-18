import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [
            { id: 1, name: "Produit A", price: 50, quantity: 1 },
            { id: 2, name: "Produit B", price: 30, quantity: 2 },
        ],
        discount: 0
    },
    reducers: {
        ajouter: (state, action) => {
            const item = state.cartItems.find(i => i.id === action.payload.id);
            if (item) {
                item.quantity += action.payload.quantity;
            } else {
                state.cartItems.push(action.payload);
            }
        },
        mettreAJourQuantite: (state, action) => {
            const item = state.cartItems.find(i => i.id === action.payload.id);
            if (item) item.quantity = action.payload.quantity;
        },
        supprimer: (state, action) => {
            state.cartItems = state.cartItems.filter(i => i.id !== action.payload);
        },
        appliquerCode: (state, action) => {
            if (action.payload === "PROMO") {
                state.discount = 0.1; 
            } else {
                state.discount = 0;
            }
        }
    },
});

export const store = configureStore({
    reducer: cartSlice.reducer,
});

export const { ajouter, mettreAJourQuantite, supprimer, appliquerCode } = cartSlice.actions;
