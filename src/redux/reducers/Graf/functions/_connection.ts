import type { PayloadAction } from "@reduxjs/toolkit";

export default (
  state: Graf,
  action: PayloadAction<
    CRUD<Connect, void, Connect>
  >
) => {
  const { type, data } = action.payload;

  if (type === "create") {
    const index = state.connections.findIndex(
      (el) => el.connect.includes(data[0]) && el.connect.includes(data[1])
    );

    if (index == -1) {
      if (data[0] === data[1]) {
        state.connections.push({
          connect: data,
          cycle: 1
        })
      } else {
        state.connections.push({
          connect: data,
          "1 -> 2": 1
        })
      }
    } else {
      const connections = state.connections[index]
      if (connections.connect[0] === data[0] && connections["1 -> 2"]) {
        connections["1 -> 2"]++
      } else if (connections["2 -> 1"]) {
        connections["2 -> 1"]++
      } else if (connections.cycle) {
        connections.cycle++
      }
    }
  } else if (type === "delete") {
    const index = state.connections.findIndex(
      (el) => el.connect.includes(data[0]) && el.connect.includes(data[1])
    );
    if (index == -1) return

    const connections = state.connections[index]
    if (connections.connect[0] === data[0] && connections["1 -> 2"]) {
      connections["1 -> 2"]--
    } else if (connections["2 -> 1"]) {
      connections["2 -> 1"]--
    } else if (connections.cycle) {
      connections.cycle--
    }

    if (!connections["1 -> 2"] && !connections["2 -> 1"] && !connections.cycle) {
      state.connections.filter((_, i) => i !== index)
    }
  }
};
