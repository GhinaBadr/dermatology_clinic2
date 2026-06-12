import { createAsyncThunk } from "@reduxjs/toolkit";
import api  from "../../api/api";

export const createDevice = createAsyncThunk(
  "device/createDevice",
  async (deviceData, { rejectWithValue }) => {
    try {
      const response = await api.post("/devices/", deviceData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

export const updateDevice = createAsyncThunk(
  "device/updateDevice",
  async ({ device_id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/devices/${device_id}`, data, {
        // headers: {
        //   "Content-Type": "multipart/form-data",
        // },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data ?? error.message ??  "Failed to update device");
    }
  }
);

export const fetchDevices = createAsyncThunk(
  "device/fetchDevices",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/devices/all");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch devices"
      );
    }
  }
);

export const deleteDevice = createAsyncThunk(
  "device/deleteDevices",
  async (device_id, { rejectWithValue }) => {
    try {
      await api.delete(`/devices/${device_id}`);
      return device_id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to delete device"
      );
    }
  }
);