import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

export const fetchSpecialists = createAsyncThunk(
  "specialist/fetchSpecialists",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/specialists/");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch specialists"
      );
    }
  }
);

export const createSpecialist = createAsyncThunk(
    "specialist/createSpecialist",
    async (data, { rejectWithValue }) => {
      try {
        const res = await api.post("/specialists/", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data;
      } catch (err) {
        return rejectWithValue(err.response?.data || "Error");
      }
    }
  );
  

  export const updateSpecialist = createAsyncThunk(
    "specialist/updateSpecialist",
    async ({ specialist_id, data }, { rejectWithValue }) => {
      try {
        
        const res = await api.patch(`/specialists/${specialist_id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data;
      } catch (err) {
        return rejectWithValue(err.response?.data || "Error");
      }
    }
  );
  
 
  export const deleteSpecialist = createAsyncThunk(
    "specialist/deleteSpecialist",
    async (specialist_id, { rejectWithValue }) => {
      try {
        console.log("API DELETE ID:", specialist_id);
        await api.delete(`/specialists/${specialist_id}`);
        console.log("DELETE RESPONSE:", response);
        return specialist_id;
      } catch (err) {
        return rejectWithValue(err.response?.data || "Error");
      }
    }
  );