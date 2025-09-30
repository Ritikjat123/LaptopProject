import { createSlice } from '@reduxjs/toolkit'
export const cartSlice = createSlice({
     name: 'cartSlice',
     initialState: {
          cart: [],
     },

     reducers: {
          handleAddToCart1: (state, action) => {
               console.log("aapne single card dispathch vala hai")
               console.log(action)
               state.cart = { ...state.cart, ...action.payload }
          }


     }
})


export const { handleAddToCart1 } = cartSlice.actions

export default cartSlice.reducer
