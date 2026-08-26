import type { AnimatedIconDefinition } from "../types";

export const MenuIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Menu",
  parts: [
    {
      element: "line",
      props: { x1: "4", y1: "6", x2: "20", y2: "6" },
      animation: "fade",
    },
    {
      element: "line",
      props: { x1: "4", y1: "12", x2: "20", y2: "12" },
      animation: "fade",
    },
    {
      element: "line",
      props: { x1: "4", y1: "18", x2: "20", y2: "18" },
      animation: "fade",
    },
  ],
};