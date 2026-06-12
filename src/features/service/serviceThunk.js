import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

export const fetchServices = createAsyncThunk(
  "services/fetchServices",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/services/");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const createService = createAsyncThunk(
  "services/createService",
  async (data, thunkAPI) => {
    try {
      const response = await axios.post( "/services/", data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const updateService = createAsyncThunk(
  "service/updateService",
  async ({ id, data }, thunkAPI) => {
    try {
      const response = await axios.put(
        `/services/${id}/`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error(" UPDATE ERROR", error);
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


export const deleteService = createAsyncThunk(
  "services/deleteService",
  async (service_id, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/services/${service_id}`);
      return service_id;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);