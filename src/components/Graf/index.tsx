import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { tops } from "@redux/reducers/Graf/reducer";
import { type RootState } from "@redux/index";
import Circle from "./Circle";
import classNames from "classnames";
import { useGraf } from "@contexts/Diagram/context";

export default function Graf() {
  const stateRedux = useSelector<RootState, Graf>((state) => state.diagram);
  const dispatch = useDispatch();
  const context = useGraf();

  const handleDoubleClick = useCallback<React.MouseEventHandler<SVGSVGElement>>(
    (event) => {
      event.preventDefault();
      if (!context || !context.refSVG.current) return;

      const element = context.refSVG.current.getBoundingClientRect();
      const x = event.clientX - element.left;
      const y = event.clientY - element.top;

      dispatch(tops({ type: "create", data: { x, y } }));
    },
    [context, dispatch]
  );

  // Оптимизация: вынесение констант
  const gradientId = "tops";
  const filterId = "drop-shadow";
  const markerArrow = "arrow-angled";

  return (
    context && (
      <svg
        ref={context.refSVG}
        className={classNames("w-full h-full", {
          "cursor-none": context && context.data.lock,
        })}
        onDoubleClick={handleDoubleClick}
      >
        <defs>
          <radialGradient
            id={gradientId}
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="55%" stopColor="oklch(75% 0.183 55.934)" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </radialGradient>

          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="2"
              floodColor="rgba(0,0,0)"
              floodOpacity="0.8"
            />
          </filter>
          <marker
            id={markerArrow}
            markerWidth="15"
            markerHeight="10"
            refX="14"
            refY="5"
            orient="auto"
          >
            <path d="M0,0 L15,5 L0,10 L5,5 Z" className="fill-orange-400" />
          </marker>
        </defs>

        {stateRedux.tops.map((el, index) => (
          <Circle {...el} key={index} index={index}/>
        ))}
      </svg>
    )
  );
}
