import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import portfolioReducer from "../features/portfolio/portfolioSlice";
import tradingReducer from "../features/trading/tradingSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    portfolio: portfolioReducer,
    trading: tradingReducer,
  },
});
