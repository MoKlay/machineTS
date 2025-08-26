import { createSlice } from "@reduxjs/toolkit";
import reducers from "./functions"

const INIT: ConfigM = {
  states: [],
  alphabet: [],
  rules: {},
  initState: "",
  finalState: "",
  empty: " ",
  separator: ";",
};


const slice = createSlice({
  name: "config",
  initialState: INIT,
  reducers
});

export const { state, alphabet, rules, init } = slice.actions;
export default slice.reducer;
