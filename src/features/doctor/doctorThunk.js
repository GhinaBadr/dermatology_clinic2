import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

export const fetchDoctors = createAsyncThunk(
  "doctors/fetch",
  async () => {
    const response = await api.get("/doctors/"); // حسب API عندك
    return response.data;
  }
);
export const createDoctor = createAsyncThunk(
  "doctors/create",
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post("/doctors/create", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);