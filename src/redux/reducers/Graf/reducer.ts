import { createSlice } from "@reduxjs/toolkit";
import reducers from './functions'

const INIT: Graf = {
  tops: [],
  connections: []
}


const slice = createSlice({
  name: 'Graf',
  initialState: INIT,
  reducers
});

export const { tops, connections } = slice.actions;
export default slice.reducer;