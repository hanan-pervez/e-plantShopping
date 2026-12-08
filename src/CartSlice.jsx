import { createSlice } from "@reduxjs/toolkit";

export const CartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // { name, image, description, cost, quantity }
  },
  reducers: {
    addItem: (state, action) => {
      const { name, image, description, cost } = action.payload;
      const existing = state.items.find((item) => item.name === name);
      if (!existing) {
        state.items.push({ name, image, description, cost, quantity: 1 });
      }
    },
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const target = state.items.find((item) => item.name === name);
      if (!target) return;

      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.name !== name);
      } else {
        target.quantity = quantity;
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload);
    },
  },
});

export const { addItem, updateQuantity, removeItem } = CartSlice.actions;
export default CartSlice.reducer;