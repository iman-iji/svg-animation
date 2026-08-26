import type { AnimatedIconDefinition } from "../types";

export const SearchIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Search",
  parts: [
    {
      element: "circle",
      props: { cx: "11", cy: "11", r: "7" },
      animation: "draw",
    },
    {
      element: "line",
      props: { x1: "21", y1: "21", x2: "16.65", y2: "16.65" },
      animation: "fade",
    },
  ],
};