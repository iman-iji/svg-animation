import type { AnimatedIconDefinition } from "../types";

export const XIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Close",
  parts: [
    {
      element: "line",
      props: { x1: "18", y1: "6", x2: "6", y2: "18" },
      animation: "draw",
    },
    {
      element: "line",
      props: { x1: "6", y1: "6", x2: "18", y2: "18" },
      animation: "draw",
    },
  ],
};