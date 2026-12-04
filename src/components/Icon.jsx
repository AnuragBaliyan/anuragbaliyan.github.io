import React from "react";

const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  upRight: "M6 18 18 6M6 6h12v12",
  down: "M12 4v16m-6-6 6 6 6-6",
  left: "m14.5 6-6 6 6 6",
  right: "m9.5 6 6 6-6 6",
  pause: "M9 5v14m6-14v14",
  play: "m8 5 10 7-10 7Z",
  pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  menu: "M4 8h16M4 16h16",
  close: "m6 6 12 12M6 18 18 6",
  layers: "m12 3 10 5-10 5L2 8Zm-9 9 9 5 9-5M3 16l9 5 9-5",
};
export default function Icon({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
