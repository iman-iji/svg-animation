import type { AnimatedIconDefinition } from "../types";

export const BellIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Bell",
  parts: [
    {
      element: "path",
      props: {
        d: "M18 8A6 6 0 0 0 6 8c0 7-3 7-3 9h18c0-2-3-2-3-9",
      },
      animation: "draw",
    },
    {
      element: "path",
      props: {
        d: "M13.73 21a2 2 0 0 1-3.46 0",
      },
      animation: "fade",
    },
  ],
};