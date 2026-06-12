import { configureStore } from "@reduxjs/toolkit";
import offerReducer from "../features/offer/offerSlice";
import authReducer from "../features/auth/authSlice";
import deviceReducer from "../features/device/deviceSlice";
import specialistReducer from "../features/specialist/specialistSlice";
import appointmentReducer from "../features/appointment/appointmentSlice";
import doctorReducer from "../features/doctor/doctorSlice"
import serviceReducer from "../features/service/serviceSlice";
export const store = configureStore({
  reducer: {
    offer: offerReducer,
    auth: authReducer,
    device: deviceReducer,
    specialist: specialistReducer,
    appointment: appointmentReducer,
    doctors:doctorReducer,
    service:serviceReducer,
  },
});