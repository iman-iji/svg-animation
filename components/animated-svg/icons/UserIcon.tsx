import type { AnimatedIconDefinition } from "../types";

export const UserIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "User",
  parts: [
    {
      element: "circle",
      props: { cx: "12", cy: "8", r: "4" },
      animation: "draw",
    },
    {
      element: "path",
      props: {
        d: "M20 21a8 8 0 0 0-16 0",
      },
      animation: "draw",
    },
  ],
};