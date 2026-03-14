import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UiState = {
  searchQuery: string;
  isLoggedIn: boolean;
};

const initialState: UiState = {
  searchQuery: "",
  isLoggedIn: false
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    toggleLogin: (state) => {
      state.isLoggedIn = !state.isLoggedIn;
    }
  }
});

export const { setSearchQuery, toggleLogin } = uiSlice.actions;
export default uiSlice.reducer;
