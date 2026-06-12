import { createAsyncThunk } from "@reduxjs/toolkit";
import api  from "../../api/api";

export const createOffer = createAsyncThunk(
  "offer/createOffer",
  async (offerData, { rejectWithValue }) => {
    try {
      const response = await api.post("/offers/add", offerData, {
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

export const fetchOffers = createAsyncThunk(
  "offer/fetchOffers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/offers/active_offers");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch offers"
      );
    }
  }
);

export const updateOffer = createAsyncThunk(
  "offer/updateOffer",
  async ({ offer_id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/offers/${offer_id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to update offer"
      );
    }
  }
);

export const deleteOffer = createAsyncThunk(
  "offer/deleteOffer",
  async (offer_id, { rejectWithValue }) => {
    try {
      await api.delete(`/offers/${offer_id}`);
      return offer_id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to delete offer"
      );
    }
  }
);