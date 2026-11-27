import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../../api";

export const verifySession = createAsyncThunk(
  "auth/verifySession",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/userVerification`, {
        withCredentials: true,
      });

      if (!data.status || !data.user) {
        return rejectWithValue("Your session has expired.");
      }

      return data.user;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to verify your session."
      );
    }
  },
  {
    condition: (_, { getState }) => getState().auth.status !== "loading",
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    status: "idle",
    error: null,
  },
  reducers: {
    clearSession(state) {
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(verifySession.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(verifySession.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = "succeeded";
      })
      .addCase(verifySession.rejected, (state, action) => {
        state.user = null;
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { clearSession } = authSlice.actions;
export default authSlice.reducer;
