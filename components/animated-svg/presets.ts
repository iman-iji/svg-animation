import type { AnimationDefinition, AnimationName } from "./types";

export const animationPresets: Record<AnimationName, AnimationDefinition> = {
  none: {
    variants: {
      idle: { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 },
      active: { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 },
    },
  },
  fade: {
    variants: {
      idle: { opacity: 0 },
      active: { opacity: 1 },
    },
    transition: { duration: 0.35, ease: "easeOut" },
  },
  draw: {
    variants: {
      idle: { pathLength: 0, opacity: 0.35 },
      active: { pathLength: 1, opacity: 1 },
    },
    transition: { duration: 0.6, ease: "easeInOut" },
  },
  wiggle: {
    variants: {
      idle: { rotate: 0 },
      active: {
        rotate: [0, -10, 10, -6, 6, 0],
        transition: { duration: 0.55, ease: "easeInOut" },
      },
    },
  },
  bounce: {
    variants: {
      idle: { y: 0 },
      active: {
        y: [0, -4, 0],
        transition: { duration: 0.45, ease: "easeOut" },
      },
    },
  },
  pop: {
    variants: {
      idle: { scale: 1 },
      active: {
        scale: [1, 1.18, 0.96, 1],
        transition: { duration: 0.4, ease: "easeOut" },
      },
    },
  },
  pulse: {
    variants: {
      idle: { opacity: 1 },
      active: {
        opacity: [1, 0.45, 1],
        transition: { duration: 0.5, ease: "easeInOut" },
      },
    },
  },
};

export const getAnimationDefinition = (
  animation: AnimationName | AnimationDefinition | undefined,
): AnimationDefinition => {
  if (!animation || animation === "none") {
    return animationPresets.none;
  }

  return typeof animation === "string"
    ? animationPresets[animation]
    : animation;
};
