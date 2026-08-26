import type { AnimatedIconDefinition } from "../types";

export const CheckIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Check",
  parts: [
    {
      element: "line",
      props: { x1: "20", y1: "6", x2: "9", y2: "17" },
      animation: "draw",
    },
    {
      element: "line",
      props: { x1: "9", y1: "17", x2: "4", y2: "12" },
      animation: "draw",
    },
  ],
};