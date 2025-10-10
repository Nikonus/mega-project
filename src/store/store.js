
// store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authslice"; // adjust path if needed

const store = configureStore({
  reducer: {
    auth: authReducer,   // must pass reducer object
  },
});

export default store;
