import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "./CounterSlice.js";
import ProductSlice from "./ProductSlice.js";
import  UserSlice from "./UserSlice.js";

const store = configureStore({
  reducer: {
    counterApp: CounterSlice,
    product: ProductSlice,
    userSlice: UserSlice
    
  },
});
export default store;
