import { configureStore } from "@reduxjs/toolkit";
import avionReducer from "./Slice/avionSlice";

export const store = configureStore({
  reducer: {
    avions: avionReducer,
  },
});
