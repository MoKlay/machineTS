import type { PayloadAction } from "@reduxjs/toolkit";

export default (
  state: Graf,
  action: PayloadAction<
    CRUD<TopDiagram, { index: number; update: TopDiagram }, number>
  >
) => {
  const { type, data } = action.payload;

  if (type === "create") {
    state.tops.push(data);
  } else if (type === "update") {
    const { index, update } = data;
    state.tops[index] = update;
  } else if (type === "delete") {
    state.tops = state.tops.filter((_, i) => i !== data);
    const connects: number[] = state.connections.reduce(
      (acc: number[], el, i) => {
        if (el.connect.includes(i)) acc.push(i);
        return acc;
      },
      []
    );
    state.connections = state.connections.filter((_, i) => !connects.includes(i))
  }
};
