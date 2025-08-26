import React, { useMemo } from "react";

interface PropsButton extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type">{
  type: "previous" | "play" | "pause" | "stop" | "next";
}

const PreviousIcon = (props : {className: string}) => (
  <svg
    width="28"
    height="20"
    viewBox="0 0 28 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2 9.13397C1.33333 9.51887 1.33333 10.4811 2 10.866L14 17.7942C14.6667 18.1791 15.5 17.698 15.5 16.9282L15.5 3.0718C15.5 2.302 14.6667 1.82087 14 2.20577L2 9.13397Z"
      fill="#FF5050"
    />
    <g filter="url(#filter0_d_1_44)">
      <path
        d="M9 9.13397C8.33333 9.51887 8.33333 10.4811 9 10.866L21 17.7942C21.6667 18.1791 22.5 17.698 22.5 16.9282L22.5 3.0718C22.5 2.302 21.6667 1.82087 21 2.20577L9 9.13397Z"
        fill="#FF5050"
      />
    </g>
  </svg>
);

const NextIcon = (props : {className: string}) => (
  <svg
    width="28"
    height="20"
    viewBox="0 0 28 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2 9.13397C1.33333 9.51887 1.33333 10.4811 2 10.866L14 17.7942C14.6667 18.1791 15.5 17.698 15.5 16.9282L15.5 3.0718C15.5 2.302 14.6667 1.82087 14 2.20577L2 9.13397Z"
      fill="#FF5050"
    />
    <g filter="url(#filter0_d_1_44)">
      <path
        d="M9 9.13397C8.33333 9.51887 8.33333 10.4811 9 10.866L21 17.7942C21.6667 18.1791 22.5 17.698 22.5 16.9282L22.5 3.0718C22.5 2.302 21.6667 1.82087 21 2.20577L9 9.13397Z"
        fill="#FF5050"
      />
    </g>
  </svg>
);

const PlayIcon = (props : {className: string}) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8 5V19L19 12L8 5Z"
      fill="#FF5050"
    />
  </svg>
);

const PauseIcon = (props : {className: string}) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect x="6" y="5" width="4" height="14" fill="#FF5050" />
    <rect x="14" y="5" width="4" height="14" fill="#FF5050" />
  </svg>
);

const StopIcon = (props : {className: string}) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect x="6" y="6" width="12" height="12" fill="#FF5050" />
  </svg>
);

export default function Button({ type, ...props }: PropsButton) {
  const icon = useMemo(() => {
    const className = "group-hover:scale-125 transition-transform group-active:scale-90"
    switch (type) {
      case "previous":
        return <PreviousIcon className={"" + className}/>;
      case "next":
        return <NextIcon className={"rotate-180 " + className}/>;
      case "play":
        return <PlayIcon className={"" + className}/>;
      case "pause":
        return <PauseIcon className={"" + className}/>;
      case "stop":
        return <StopIcon className={"" + className}/>;
      default:
        return null;
    }
  }, [type]);

  return (
    <button
      {...props}
      className="group bg-white border-gray-400 border-1 shadow-[0_4px_4px] shadow-gray-400 w-12.5 rounded-full h-12.5 flex items-center justify-center hover:bg-gray-100 hover:shadow-[0_6px_4px] hover:shadow-orange-400 hover:border-orange-400 transition-all hover:-translate-y-1 active:translate-y-0"
      aria-label={type}
    >
      {icon}
    </button>
  );
}