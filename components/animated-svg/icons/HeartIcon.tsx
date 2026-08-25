import type { AnimatedIconDefinition } from "../types";

export const HeartIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Heart",
  parts: [
    {
      element: "path",
      props: {
        d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z",
        fillRule: "evenodd",
        clipRule: "evenodd",
      },
      animation: "draw",
    },
    {
      element: "path",
      props: {
        d: "M12 21.23 3.16 12.39a5.5 5.5 0 0 1 7.78-7.78L12 5.67l1.06-1.06a5.5 5.5 0 0 1 7.78 7.78L12 21.23Z",
        opacity: 0,
        fill: "currentColor",
        stroke: "none",
      },
      animation: {
        variants: {
          idle: { opacity: 0 },
          active: { opacity: 0.12 },
        },
        transition: { duration: 0.25 },
      },
    },
  ],
};
