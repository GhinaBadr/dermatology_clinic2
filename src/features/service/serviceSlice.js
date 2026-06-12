import { createSlice } from "@reduxjs/toolkit";
import { fetchServices,createService ,deleteService,updateService} from"./serviceThunk";

const initialState = {
  services: [],
  loading: false,
  error: null,
  success: false,
  service:null,
};

const serviceSlice = createSlice({
  name: "services",
  initialState,
  reducers: {resetDeviceState: (state) => {
    state.loading = false;
    state.success = false;
    state.error = null;
    state.service = null;
  },
},
  extraReducers: (builder) => {
    builder
    .addCase(createService.pending, (state) => {
      state.loading = true;
      state.success = false;
      state.error = null;
    })
    .addCase(createService.fulfilled, (state , action) => {
      state.loading = false;
      state.success = true;
      state.service = action.payload;
    })
    .addCase(createService.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteService.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteService.fulfilled, (state, action) => {
        state.loading = false;
        state.services = state.services.filter(
          (service) => service.id !== action.payload
        );
      })
      .addCase(deleteService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateService.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.services = state.services.map((service) =>
          offer.service_id === action.payload.service_id
            ? action.payload
            : offer
        );
      })
      .addCase(updateService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default serviceSlice.reducer;