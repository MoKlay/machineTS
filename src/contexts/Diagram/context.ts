import { createContext, useContext } from "react";

export type Event = "" | "Добавление связи";
type Position = Pick<TopDiagram, "x" | "y">;

interface State {
  event: Event;
  positionCursor: Position;
  lock: boolean;
}

interface Context {
  data: State;
  functions: {
    [K in keyof State]: React.Dispatch<React.SetStateAction<State[K]>>;
  };
  refSVG: React.RefObject<SVGSVGElement | null>;
}
const context = createContext<Context | null>(null)

export default context

export function useGraf() {
  return useContext(context)
}