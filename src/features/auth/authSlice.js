import { createSlice } from "@reduxjs/toolkit";
import { loginUser } from "../auth/authThunk";

const initialState = {
  loading: false,
  error: null,
  token: null,
  role:null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.access_token;
        state.role= action.payload.role;
        localStorage.setItem("token", action.payload.access_token);
        localStorage.setItem("role", action.payload.role);
        console.log("LOGIN RESPONSE:", action.payload);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;