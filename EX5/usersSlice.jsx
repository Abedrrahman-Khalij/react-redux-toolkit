import { configureStore, createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
    name: "users",
    initialState: {
        users: [
            { id: 1, name: "ABDOU", username: "ABDOU", email: "ABDOU@example.com" },
            { id: 2, name: "AHMED", username: "AHMED", email: "AHMED@example.com" },
        ],
    },
    reducers: {
        ajouter: (state, action) => {
            state.users.push(action.payload);
        },
        modifier: (state, action) => {
            const user = state.users.find(u => u.id === action.payload.id);
            if (user) {
                user.name = action.payload.name;
                user.username = action.payload.username;
                user.email = action.payload.email;
            }
        },
        supprimer: (state, action) => {
            state.users = state.users.filter(u => u.id !== action.payload);
        },
    },
});
export const store = configureStore({
    reducer: usersSlice.reducer,
});

export const { ajouter, modifier, supprimer } = usersSlice.actions;
