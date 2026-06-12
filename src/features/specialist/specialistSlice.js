import { createSlice } from "@reduxjs/toolkit";
import { fetchSpecialists,createSpecialist,updateSpecialist,deleteSpecialist} from "./specialistThunk";

const initialState = {
  specialists: [],
  loading: false,
  error: null,
};

const specialistSlice = createSlice({
  name: "specialist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      
      .addCase(fetchSpecialists.fulfilled, (state, action) => {
        state.specialists = action.payload;
      })

      
      .addCase(createSpecialist.fulfilled, (state, action) => {
        state.specialists.push(action.payload);
      })

   
      .addCase(updateSpecialist.fulfilled, (state, action) => {
        const index = state.specialists.findIndex(
          (s) => s.specialist_id === action.payload.specialist_id
        );
        if (index !== -1) state.specialists[index] = action.payload;
      })

     
      .addCase(deleteSpecialist.fulfilled, (state, action) => {
        state.specialists = state.specialists.filter(
          (s) => s.specialist_id !== action.payload
        );
      });
  },
});

export default specialistSlice.reducer;