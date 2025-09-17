import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";



const CartSlice = createSlice({
    name: "CartSlice",
    initialState: {
        cartitems: []  ,  
    },
    
    reducers: {
        addToCart: (state, { payload }) => {
            const Addto=state.cartitems.find((object)=>object.id==payload.id)
            if(!Addto){
                state.cartitems.push(payload);
                toast.success("item added")
            }
            console.log("payload->",payload.id)

        },
       

    }
    
})


export const { addToCart,removeFromCart} = CartSlice.actions
export default CartSlice.reducer