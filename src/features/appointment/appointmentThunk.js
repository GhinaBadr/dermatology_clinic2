import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api"; 


export const createAppointment = createAsyncThunk(
    "appointments/create",
    async (data, { rejectWithValue }) => {
      try {
        const response = await api.post("/appointments/add", data);
        return response.data;
      } catch (error) {
        return rejectWithValue(error.response.data);
      }
    }
  );
  
export const fetchAppointments = createAsyncThunk(
  "appointments/fetch",
  async () => {
    const response = await api.get("/secretaries/appointments");
    return response.data;
  }
);

export const updateAppointment = createAsyncThunk(
  "appointments/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/appointments/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteAppointment = createAsyncThunk(
  "appointments/delete",
  async (appointment_id, { rejectWithValue }) => {
    try {
      await api.delete(`/appointments/${appointment_id}`);
      return appointment_id;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);