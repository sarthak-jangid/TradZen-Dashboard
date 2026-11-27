import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  buyWindowOpen: false,
  sellWindowOpen: false,
  selectedStockUID: "",
  selectedStock: null,
};

const tradingSlice = createSlice({
  name: "trading",
  initialState,
  reducers: {
    openBuyWindow(state, action) {
      state.buyWindowOpen = true;
      state.sellWindowOpen = false;
      state.selectedStockUID = action.payload.uid;
      state.selectedStock = action.payload.stock;
    },
    openSellWindow(state, action) {
      state.sellWindowOpen = true;
      state.buyWindowOpen = false;
      state.selectedStockUID = action.payload.uid;
      state.selectedStock = action.payload.stock;
    },
    closeTradeWindows() {
      return initialState;
    },
  },
});

export const { openBuyWindow, openSellWindow, closeTradeWindows } =
  tradingSlice.actions;
export default tradingSlice.reducer;
