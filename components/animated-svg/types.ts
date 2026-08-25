import type {
  HTMLMotionProps,
  SVGMotionProps,
  TargetAndTransition,
  Variants,
} from "motion/react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export type AnimationName =
  | "none"
  | "fade"
  | "draw"
  | "wiggle"
  | "bounce"
  | "pop"
  | "pulse";

export type AnimationDefinition = {
  variants: Variants;
  transition?: TargetAndTransition["transition"];
};

export type IconPartElement =
  | "path"
  | "circle"
  | "line"
  | "polyline"
  | "polygon"
  | "rect"
  | "g";

export type IconPartProps = Record<string, string | number | undefined>;

export type IconPart = {
  element: IconPartElement;
  props: IconPartProps;
  animation?: AnimationName | AnimationDefinition;
  children?: IconPart[];
};

export type AnimatedIconDefinition = {
  viewBox: string;
  label: string;
  parts: IconPart[];
};

export type IconComponent = ForwardRefExoticComponent<
  AnimatedIconProps & RefAttributes<SVGSVGElement>
>;

export type AnimatedIconProps = Omit<SVGMotionProps<SVGSVGElement>, "children"> & {
  size?: number | string;
  strokeWidth?: number;
  mountAnimation?: AnimationName;
  hoverAnimation?: AnimationName;
  clickAnimation?: AnimationName;
  customAnimations?: Partial<Record<AnimationName, AnimationDefinition>>;
  icon: AnimatedIconDefinition;
  title?: string;
};

export type AnimatedIconHandle = {
  playClick: () => void;
  reset: () => void;
};

export type AnimatedIconButtonProps = Omit<
  HTMLMotionProps<"button">,
  "children" | "onClick"
> & {
  icon: AnimatedIconDefinition;
  label: string;
  onClick?: () => void;
} & Pick<
    AnimatedIconProps,
    | "size"
    | "strokeWidth"
    | "mountAnimation"
    | "hoverAnimation"
    | "clickAnimation"
    | "customAnimations"
  >;
