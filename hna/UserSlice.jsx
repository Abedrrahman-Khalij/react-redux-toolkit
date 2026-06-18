import { configureStore ,createSlice } from "@reduxjs/toolkit"

const UserSlice=createSlice({
    name:"User",
    initialState:{
        users:[]
    },
    reducers:{
        ajouter:(state,action)=>{
            state.users.push(action.payload)
            // state.users[...state.users,action.payload]

        },
        modifier:(state,action)=>{
            const user=state.users.find((u)=>u.id===action.payload.id)
            if(user){
                user.name=action.payload.name
                user.username=action.payload.username
                user.email=action.payload.email
            }
            
        },
        supprimer:(state,action)=>{
            state.users=state.users.filter((u)=>u.id!==action.payload)
        }
    }
    })
    export const store =configureStore({
        reducer:UserSlice.reducer
    })
    export const {ajouter,modifier,supprimer}=UserSlice.actions