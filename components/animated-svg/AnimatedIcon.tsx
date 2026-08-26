"use client";

import {
  motion,
  useAnimationControls,
  useReducedMotion,
} from "motion/react";
import {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import type { ReactNode } from "react";

import { animationPresets, getAnimationDefinition } from "./presets";
import type {
  AnimatedIconButtonProps,
  AnimatedIconHandle,
  AnimatedIconProps,
  AnimationDefinition,
  IconPart,
} from "./types";

const getPartComponent = (part: IconPart) => {
  switch (part.element) {
    case "circle":
      return motion.circle;
    case "line":
      return motion.line;
    case "polyline":
      return motion.polyline;
    case "polygon":
      return motion.polygon;
    case "rect":
      return motion.rect;
    case "g":
      return motion.g;
    case "path":
    default:
      return motion.path;
  }
};

const combineVariants = (
  first: AnimationDefinition,
  second: AnimationDefinition,
): AnimationDefinition => ({
  variants: {
    idle: {
      ...first.variants.idle,
      ...second.variants.idle,
    },
    active: {
      ...first.variants.active,
      ...second.variants.active,
    },
  },
  transition: second.transition ?? first.transition,
});

const getPartAnimation = (
  part: IconPart,
  customAnimations: AnimatedIconProps["customAnimations"],
): AnimationDefinition => {
  const animation = part.animation;

  if (animation && typeof animation === "string" && customAnimations?.[animation]) {
    return customAnimations[animation];
  }

  return getAnimationDefinition(animation);
};

const getCombinedDefinition = (
  part: IconPart,
  animation: AnimatedIconProps["mountAnimation"],
  customAnimations: AnimatedIconProps["customAnimations"],
): AnimationDefinition =>
  combineVariants(
    getAnimationDefinition(animation),
    getPartAnimation(part, customAnimations),
  );

const isDrawDefinition = (definition: AnimationDefinition): boolean => {
  const idle = definition.variants.idle as Record<string, unknown> | undefined;
  return Boolean(idle && typeof idle.strokeDashoffset === "number");
};

const renderPart = (
  part: IconPart,
  key: string,
  mountAnimation: AnimatedIconProps["mountAnimation"],
  customAnimations: AnimatedIconProps["customAnimations"],
  reducedMotion: boolean,
): ReactNode => {
  const Component = getPartComponent(part);
  const definition = getCombinedDefinition(
    part,
    mountAnimation,
    customAnimations,
  );
  const draw = isDrawDefinition(definition);

  return (
    <Component
      key={key}
      {...part.props}
      strokeDasharray={draw ? 1000 : undefined}
      variants={definition.variants}
      initial={reducedMotion ? "active" : "idle"}
      animate="active"
      transition={
        reducedMotion ? { duration: 0 } : definition.transition
      }
      vectorEffect="non-scaling-stroke"
    >
      {part.children?.map((child, childIndex) =>
        renderPart(
          child,
          `${key}-${child.element}-${childIndex}`,
          mountAnimation,
          customAnimations,
          reducedMotion,
        ),
      )}
    </Component>
  );
};

export const AnimatedIcon = forwardRef<
  AnimatedIconHandle,
  AnimatedIconProps
>(function AnimatedIcon(
  {
    icon,
    size = 24,
    strokeWidth = 1.8,
    mountAnimation = "fade",
    hoverAnimation = "wiggle",
    clickAnimation = "pop",
    customAnimations,
    title,
    ...svgProps
  },
  ref,
) {
  const reducedMotion = useReducedMotion() ?? false;
  const controls = useAnimationControls();
  const rootRef = useRef<SVGSVGElement>(null);
  const clickDefinition = getAnimationDefinition(
    customAnimations?.[clickAnimation] ?? clickAnimation,
  );
  const hoverDefinition = getAnimationDefinition(
    customAnimations?.[hoverAnimation] ?? hoverAnimation,
  );
  const clickTransition = useMemo(
    () => (reducedMotion ? { duration: 0 } : clickDefinition.transition),
    [clickDefinition.transition, reducedMotion],
  );

  useImperativeHandle(
    ref,
    () => ({
      playClick: () => {
        if (reducedMotion) return;

        void controls
          .start("active", clickTransition)
          .then(() => controls.start("idle", { duration: 0.18 }));
      },
      reset: () => {
        controls.set("idle");
      },
    }),
    [clickTransition, controls, reducedMotion],
  );

  const clickVariants = useMemo(
    () => ({
      idle: animationPresets.none.variants.idle,
      active: clickDefinition.variants.active,
    }),
    [clickDefinition],
  );

  const handleTap = () => {
    if (reducedMotion) return;
    void controls
      .start("active", clickTransition)
      .then(() => controls.start("idle", { duration: 0.18 }));
  };

  return (
    <motion.svg
      ref={rootRef}
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      variants={clickVariants}
      initial={reducedMotion ? "idle" : "idle"}
      animate={controls}
      whileHover={
        reducedMotion
          ? undefined
          : typeof hoverDefinition.variants.active === "function"
            ? undefined
            : hoverDefinition.variants.active
      }
      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
      onTap={handleTap}
      style={{ display: "block", transformOrigin: "center" }}
      {...svgProps}
    >
      <title>{title ?? icon.label}</title>
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {icon.parts.map((part, index) =>
          renderPart(
            part,
            `${part.element}-${index}`,
            mountAnimation,
            customAnimations,
            reducedMotion,
          ),
        )}
      </g>
    </motion.svg>
  );
});

export const AnimatedIconButton = forwardRef<
  AnimatedIconHandle,
  AnimatedIconButtonProps
>(function AnimatedIconButton(
  {
    icon,
    label,
    onClick,
    size,
    strokeWidth,
    mountAnimation,
    hoverAnimation,
    clickAnimation,
    customAnimations,
    ...buttonProps
  },
  ref,
) {
  const iconRef = useRef<AnimatedIconHandle>(null);

  useImperativeHandle(ref, () => ({
    playClick: () => iconRef.current?.playClick(),
    reset: () => iconRef.current?.reset(),
  }));

  const handleClick = () => {
    onClick?.();
  };

  return (
    <motion.button
      type="button"
      aria-label={label}
      {...buttonProps}
      onClick={handleClick}
    >
      <AnimatedIcon
        ref={iconRef}
        icon={icon}
        size={size}
        strokeWidth={strokeWidth}
        mountAnimation={mountAnimation}
        hoverAnimation={hoverAnimation}
        clickAnimation={clickAnimation}
        customAnimations={customAnimations}
        aria-hidden="true"
      />
    </motion.button>
  );
});
