import type { AnimatedIconDefinition } from "../types";

export const MailIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Mail",
  parts: [
    {
      element: "rect",
      props: { x: "3", y: "5", width: "18", height: "14", rx: "2" },
      animation: "draw",
    },
    {
      element: "path",
      props: {
        d: "m3 7 9 6 9-6",
      },
      animation: "fade",
    },
  ],
};