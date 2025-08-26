import type { PayloadAction } from "@reduxjs/toolkit";

type key = keyof Omit<ConfigM, "states" | "alphabet" | "rules">

export default (state: ConfigM, action: PayloadAction<{type: key, data: string}>) => {
  const {payload} = action
  const {type, data} = payload
  
  if (state.states.includes(data)) {
    switch (type) {
      case "empty":
      case "separator":
        if (!state.alphabet.includes(data) && data.length == 1) state[type] = data
        break;
      case "finalState":
      case "initState":
        if (!state.states.includes(data)) state[type] = data
        break;
    }
  }
};
