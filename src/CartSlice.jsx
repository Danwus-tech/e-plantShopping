import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    // Add a new plant to the cart.
    addItem: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.name === action.payload.name
      );

      // If the plant is already in the cart, increase its quantity.
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        // Add the new plant with an initial quantity of 1.
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    // Remove a plant from the cart based on its name.
    removeItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item.name !== action.payload
      );
    },

    // Update the quantity of a plant in the cart.
    updateQuantity: (state, action) => {
      const { name, amount } = action.payload;

      // Find the plant that matches the provided name.
      const item = state.items.find((item) => item.name === name);

      // Update its quantity if the item exists.
      if (item) {
        item.quantity = amount;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
