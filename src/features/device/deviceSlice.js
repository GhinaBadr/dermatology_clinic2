import { createSlice } from "@reduxjs/toolkit";
import { createDevice,updateDevice,fetchDevices, deleteDevice } from "./deviceThunk";

const initialState = {
  loading: false,
  error: null,
  success: false,
  device: null,
  devices: [],
};

const deviceSlice = createSlice({
  name: "device",
  initialState,
  reducers: {resetDeviceState: (state) => {
    state.loading = false;
    state.success = false;
    state.error = null;
    state.device = null;
  },
},
  extraReducers: (builder) => {
    builder
      .addCase(createDevice.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createDevice.fulfilled, (state , action) => {
        state.loading = false;
        state.success = true;
        state.device = action.payload;
      })
      .addCase(createDevice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateDevice.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateDevice.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        const index = state.devices.findIndex(
          (d) => d.device_id === action.payload.device_id
        );
      
        if (index !== -1) {
          state.devices[index] = action.payload;
        }
      })
      .addCase(updateDevice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchDevices.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDevices.fulfilled, (state, action) => {
        state.loading = false;
        state.devices = action.payload;
      })
      .addCase(fetchDevices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteDevice.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteDevice.fulfilled, (state, action) => {
        state.loading = false;
        state.devices = state.devices.filter(
          (device) => device.device_id !== action.payload
        );
      })
      .addCase(deleteDevice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
  },
});
export const { resetDeviceState } = deviceSlice.actions;
export default deviceSlice.reducer;