import type { PayloadAction } from "@reduxjs/toolkit";

type Rule = {
  currentState:StateM;
  read:SymbolM;
  transition:TransitionRule;
}


export default (state: ConfigM, action: PayloadAction<CRUD<Rule, Rule, Pick<Rule, "currentState" | "read">>>) => {
  const {rules, states, alphabet} = state
  const {type, data} = action.payload
  const {currentState, read} = data

  if (!states.includes(currentState) || !alphabet.includes(read)) return

  if (type === 'create') {
    const {transition} = data
    const {state: stateMove, write, move} = transition

    if (!stateMove || !write || !move || !states.includes(stateMove) || !alphabet.includes(write) || rules[currentState][read]) return
    if (!rules[currentState]) rules[currentState] = {}
    rules[currentState][read] = transition
  } else if (type === 'update') {
    const {transition} = data
    const {state: stateMove, write, move} = transition

    if (!stateMove || !write || !move || !states.includes(stateMove) || !alphabet.includes(write) || !rules[currentState][read]) return
    rules[currentState][read] = transition

  } else if (type === 'delete') {
    delete rules[currentState][read]
    if (Object.keys(rules[currentState]).length == 0) delete rules[currentState] 
  }
};