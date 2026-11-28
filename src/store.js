import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice';

// Create the Redux store using Redux Toolkit.
const store = configureStore({
    // Define the reducers used by the Redux store.
    reducer: {
        // The cart slice is managed by cartReducer.
        cart: cartReducer,
    },
});

// Export the store so it can be provided to the React application.
export default store;