import { configureStore } from "@reduxjs/toolkit";
import robotsReducer from "./robotsSlice";
import uiReducer from "./uiSlice";

export const store = configureStore({
  reducer: {
    robots: robotsReducer,
    ui: uiReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
