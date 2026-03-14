import { createSlice } from "@reduxjs/toolkit";
import { robots } from "../data/mockData";
import { Robot } from "../types";

type RobotsState = {
  items: Robot[];
};

const initialState: RobotsState = {
  items: robots
};

const robotsSlice = createSlice({
  name: "robots",
  initialState,
  reducers: {}
});

export default robotsSlice.reducer;
