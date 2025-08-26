import type { PayloadAction } from "@reduxjs/toolkit";

export default (
  state: ConfigM,
  action: PayloadAction<
    CRUD<StateM, { oldState: StateM; newState: StateM }, StateM>
  >
) => {
  const { states } = state;
  const { type, data } = action.payload;
  if (type === "create") {
    if (!states.includes(data)) states.push(data);
  } else if (type === "update") {
    const { newState, oldState } = data;
    if (!states.includes(newState) && states.includes(oldState)) {
      const index = states.findIndex((state) => state === oldState);
      states[index] = newState;
      if (state.initState === oldState) state.initState = newState;
      if (state.finalState === oldState) state.finalState = newState;
    }
  } else if (type === "delete") {
    if (states.includes(data)) {
      const index = states.findIndex((state) => state === data);
      states.splice(index, 1);
      if (state.initState === data) state.initState = "";
      if (state.finalState === data) state.finalState = "";
    }
  }
};
