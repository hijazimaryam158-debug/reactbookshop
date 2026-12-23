import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },

  reducers: {

    addToCart(state, action) {
      const book = action.payload;
      const existingItem = state.items.find((item) => item.id === book.id);

      if (existingItem) {
        existingItem.quantity = existingItem.quantity + 1;
      } else {
        state.items.push({
          id: book.id,
          title: book.title,
          author: book.author,
          price: book.price,
          image: book.image,
          quantity: 1,
        });
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    increaseQuantity(state, action) {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.quantity = item.quantity + 1;
      }
    },

    decreaseQuantity(state, action) {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.quantity = item.quantity - 1;
   
        if (item.quantity === 0) {
          state.items = state.items.filter((i) => i.id !== action.payload);
        }
      }
    },

    clearCart(state) {
      state.items = [];
    },
  },
});


export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;


export function selectCartItems(state) {
  return state.cart.items;
}


export function selectCartCount(state) {
  let count = 0;
  for (const item of state.cart.items) {
    count = count + item.quantity;
  }
  return count;
}


export function selectCartTotal(state) {
  let total = 0;
  for (const item of state.cart.items) {
    total = total + item.price * item.quantity;
  }
  return total;
}

export default cartSlice.reducer;
