import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./slices"
const Store=configureStore({
    reducer:{
        CartSlice:CartReducer
        
    }
})
export default Store;