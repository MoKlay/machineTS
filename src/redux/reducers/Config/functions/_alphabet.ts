import type { PayloadAction } from "@reduxjs/toolkit";

export default (
  state: ConfigM,
  action: PayloadAction<
    CRUD<SymbolM, { oldSymbol: SymbolM; newSymbol: SymbolM }, SymbolM>
  >
) => {
  const {alphabet, separator, empty} = state
  const {type, data} = action.payload

  if (type === "create") {
    if (data.length > 1 || data === separator || data === empty) return
    if (!alphabet.includes(data)) alphabet.push(data)
  } else if (type === 'update') {
    const {oldSymbol, newSymbol} = data
    if (oldSymbol.length > 1 || newSymbol.length > 1 || newSymbol === separator || newSymbol === empty) return
    if (alphabet.includes(oldSymbol) && !alphabet.includes(newSymbol)){
      const index = alphabet.findIndex(symbol => symbol === oldSymbol)
      alphabet[index] = newSymbol
    }
  } else if (type === 'delete') {
    if (data.length > 1) return
    if (alphabet.includes(data)){
      const index = alphabet.findIndex(symbol => symbol === data)
      alphabet.splice(index, 1)
    }
  }
};
