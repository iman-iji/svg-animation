import type { AnimatedIconDefinition } from "../types";

export const HomeIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Home",
  parts: [
    {
      element: "path",
      props: {
        d: "M3 10.5 12 3l9 7.5",
      },
      animation: "draw",
    },
    {
      element: "path",
      props: {
        d: "M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5",
      },
      animation: "draw",
    },
  ],
};