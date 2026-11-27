import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../../api";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback;

export const fetchHoldings = createAsyncThunk(
  "portfolio/fetchHoldings",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/allHoldings`, {
        withCredentials: true,
      });
      return Array.isArray(data.holdings) ? data.holdings : [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Unable to load holdings."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().portfolio.status.holdings !== "loading",
  }
);

export const fetchFunds = createAsyncThunk(
  "portfolio/fetchFunds",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        `${API_BASE_URL}/api/funds/my-funds`,
        { withCredentials: true }
      );
      return data.funds;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Unable to load funds."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().portfolio.status.funds !== "loading",
  }
);

export const fetchOrders = createAsyncThunk(
  "portfolio/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/api/orders`, {
        withCredentials: true,
      });
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Unable to load orders."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().portfolio.status.orders !== "loading",
  }
);

export const fetchPositions = createAsyncThunk(
  "portfolio/fetchPositions",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/allPositions`, {
        withCredentials: true,
      });
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Unable to load positions."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().portfolio.status.positions !== "loading",
  }
);

export const refreshPortfolioData = () => (dispatch) =>
  Promise.all([
    dispatch(fetchHoldings()),
    dispatch(fetchFunds()),
    dispatch(fetchOrders()),
    dispatch(fetchPositions()),
  ]);

const initialState = {
  holdings: [],
  funds: null,
  orders: [],
  positions: [],
  status: {
    holdings: "idle",
    funds: "idle",
    orders: "idle",
    positions: "idle",
  },
  errors: {
    holdings: null,
    funds: null,
    orders: null,
    positions: null,
  },
};

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {
    resetPortfolio: () => initialState,
  },
  extraReducers(builder) {
    builder
      .addCase(fetchHoldings.pending, (state) => {
        state.status.holdings = "loading";
        state.errors.holdings = null;
      })
      .addCase(fetchHoldings.fulfilled, (state, action) => {
        state.holdings = action.payload;
        state.status.holdings = "succeeded";
      })
      .addCase(fetchHoldings.rejected, (state, action) => {
        state.status.holdings = "failed";
        state.errors.holdings = action.payload || action.error.message;
      })
      .addCase(fetchFunds.pending, (state) => {
        state.status.funds = "loading";
        state.errors.funds = null;
      })
      .addCase(fetchFunds.fulfilled, (state, action) => {
        state.funds = action.payload;
        state.status.funds = "succeeded";
      })
      .addCase(fetchFunds.rejected, (state, action) => {
        state.status.funds = "failed";
        state.errors.funds = action.payload || action.error.message;
      })
      .addCase(fetchOrders.pending, (state) => {
        state.status.orders = "loading";
        state.errors.orders = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
        state.status.orders = "succeeded";
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status.orders = "failed";
        state.errors.orders = action.payload || action.error.message;
      })
      .addCase(fetchPositions.pending, (state) => {
        state.status.positions = "loading";
        state.errors.positions = null;
      })
      .addCase(fetchPositions.fulfilled, (state, action) => {
        state.positions = action.payload;
        state.status.positions = "succeeded";
      })
      .addCase(fetchPositions.rejected, (state, action) => {
        state.status.positions = "failed";
        state.errors.positions = action.payload || action.error.message;
      });
  },
});

export const { resetPortfolio } = portfolioSlice.actions;
export default portfolioSlice.reducer;
