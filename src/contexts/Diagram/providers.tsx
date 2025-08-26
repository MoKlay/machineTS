import React, { useEffect, useRef, useState } from "react";
import context, { type Event } from "./context";

export default function GrafProvider({ children }: React.PropsWithChildren) {
  const [event, setEvent] = useState<Event>("");
  const [positionCursor, setCursor] = useState<Pick<TopDiagram, "x" | "y">>({ x: 0, y: 0 });
  const [lock, setLock] = useState(false);
  const refSVG = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (refSVG) {
      if (lock) refSVG.current?.requestPointerLock()
      else document.exitPointerLock()
    }
  })

  return (
    <context.Provider
      value={{data: {
        event, positionCursor, lock
      }, functions: {
        event: setEvent,
        positionCursor:setCursor,
        lock: setLock
      }, refSVG}}
    >
      {children}
    </context.Provider>
  );
}
