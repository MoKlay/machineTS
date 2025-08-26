type StateM = string
type SymbolM = string
type DirectionM = "R" | "L" | "E"

interface TransitionRule {
  state?: StateM;
  write?: SymbolM;
  move?: DirectionM;
}

type Rules = Record<StateM, Record<SymbolM, TransitionRule>>

interface ConfigM {
  states: StateM[];
  alphabet: SymbolM[];
  rules: Rules;
  initState: StateM;
  finalState: StateM;
  empty: SymbolM;
  separator: SymbolM;
}