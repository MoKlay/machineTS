import { useEffect, useRef, useState } from "react";
import { useGraf } from "@contexts/Diagram/context";
import { useDispatch, useSelector } from "react-redux";
import { tops as action } from "@redux/reducers/Graf/reducer";
import type { RootState } from "@redux/index";

export default function Circle({
  x,
  y,
  index,
}: TopDiagram & {
  index: number;
}) {
  const context = useGraf();
  const tops = useSelector((state: RootState) => state.diagram.tops);
  const dispatch = useDispatch();

  const [waves, setWave] = useState<number[]>([Date.now()]);
  const ref = useRef<SVGCircleElement>(null);
  const [move, setMove] = useState(false);

  useEffect(() => {
    if (!context || !context.refSVG || !move) return;

    function handleMove(event: MouseEvent) {
      if (context && !context.data.lock) return context.functions.lock(true);
      if (!context || !context.refSVG.current) return;
      const element = context.refSVG.current.getBoundingClientRect();
      let x = tops[index].x + event.movementX;
      let y = tops[index].y + event.movementY;

      if (x > element.width) x = element.width;
      if (y > element.height) y = element.height;
      if (x < 0) x = 0;
      if (y < 0) y = 0;

      return (
        context &&
        context.data.lock &&
        dispatch(
          action({
            type: "update",
            data: {
              index,
              update: {
                x,
                y,
              },
            },
          })
        )
      );
    }

    function handleUp() {
      setMove(false);
      context?.functions.lock(false);
    }

    context.refSVG.current?.addEventListener("pointermove", handleMove);
    context.refSVG.current?.addEventListener("mouseup", handleUp);

    return () => {
      context.refSVG.current?.removeEventListener("pointermove", handleMove);
      context.refSVG.current?.removeEventListener("mouseup", handleUp);
    };
  }, [context, dispatch, index, move, tops]);

  useEffect(() => {
    const animate = ref.current?.querySelectorAll("animate");
    animate?.forEach((el) => el.beginElement());
  }, []);

  // const handleClick = useCallback<React.MouseEventHandler<SVGCircleElement>>((event) => {
  //   setWave([...waves, Date.now()]);
  // })

  return (
    <g>
      <circle
        ref={ref}
        cx={x}
        cy={y}
        r={15}
        fill="url(#tops)"
        className="stroke-gray-400"
        filter="url(#drop-shadow)"
        onClick={() => setWave([...waves, Date.now()])}
        onDoubleClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => {
          e.preventDefault();
          setMove(true);
        }}
      >
        <animate
          attributeName="r"
          values="0;17;15"
          keyTimes="0;0.7;1"
          dur="0.5s"
          begin="0s"
          fill="freeze"
        />
        <animate
          attributeName="opacity"
          from="0"
          to="0.8"
          dur="0.3s"
          begin="0s"
          fill="freeze"
        />
      </circle>
      {waves.map((el) => (
        <circle
          key={el}
          cx={x}
          cy={y}
          r={15}
          className="fill-none stroke-orange-400 animate-(--wave-animation)"
          strokeWidth={2}
          onAnimationEnd={() => setWave(waves.filter((id) => id != el))}
        />
      ))}
    </g>
  );
}
