import { createSlice } from "@reduxjs/toolkit";
import { createOffer,fetchOffers , deleteOffer,updateOffer} from "./offerThunk";

const initialState = {
  loading: false,
  error: null,
  success: false,
  offer: null,
  offers: [],
};

const offerSlice = createSlice({
  name: "offer",
  initialState,
  reducers: {resetOfferState: (state) => {
    state.loading = false;
    state.success = false;
    state.error = null;
    state.offer = null;
  },
},
  extraReducers: (builder) => {
    builder
      .addCase(createOffer.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createOffer.fulfilled, (state , action) => {
        state.loading = false;
        state.success = true;
        state.offer = action.payload;
      })
      .addCase(createOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOffers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.loading = false;
        state.offers = action.payload;
      })
      .addCase(fetchOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteOffer.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteOffer.fulfilled, (state, action) => {
        state.loading = false;
        state.offers = state.offers.filter(
          (offer) => offer.offer_id !== action.payload
        );
      })
      .addCase(deleteOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateOffer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOffer.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.offers = state.offers.map((offer) =>
          offer.offer_id === action.payload.offer_id
            ? action.payload
            : offer
        );
      })
      .addCase(updateOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { resetOfferState } = offerSlice.actions;
export default offerSlice.reducer;