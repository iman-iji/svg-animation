# Custom SVG – Animated Icon Library

A **production-ready, scalable animated SVG system** for Next.js + TypeScript, built with [Motion for React](https://motion.dev) (`motion/react`).

Icons are **inline SVGs** built with `motion.svg`, `motion.path`, `motion.g`, and other Motion SVG components. Animation logic lives in reusable **Motion variants**, so there is **no React state** for transient animation states.

## Features

- **Mount animations** via variants (`initial` → `animate`)
- **Hover animations** via `whileHover`
- **Click / tap animations** via `whileTap` and Motion controls for full click sequences
- **Imperative control** through a `ref` handle (`playClick()` / `reset()`)
- **Composable interactions**: `mount → hover → click → return to correct state`, safe under rapid hover/click
- **Reusable presets** plus per-icon **custom path-level animations**
- Respects **`prefers-reduced-motion`**
- **Accessible**: use `AnimatedIconButton` for semantic `<button>`-based interactive icons
- **Performant**: animates transforms/opacity, avoids unnecessary re-renders
- **Strict TypeScript** – no `any` and no extra runtime dependencies beyond Motion

## Getting Started

This is a pnpm-based Next.js App Router project.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
pnpm dev        # start the development server
pnpm build      # production build
pnpm start      # run the production build
pnpm lint       # lint
```

## Usage

### Basic icon

```tsx
import { AnimatedIcon, BellIcon } from "@/components/animated-svg";

<AnimatedIcon
  icon={BellIcon}
  size={24}
  mountAnimation="fade"
  hoverAnimation="wiggle"
  clickAnimation="pop"
/>
```

### Declarative examples

```tsx
// Mount only
<AnimatedIcon icon={HeartIcon} size={32} mountAnimation="draw" />

// Hover only
<AnimatedIcon icon={BellIcon} hoverAnimation="bounce" />

// Click/tap only
<AnimatedIcon icon={HeartIcon} clickAnimation="pulse" />
```

### Semantic button wrapper

Wrap interactive icons in a real `<button>` for accessibility:

```tsx
import { AnimatedIconButton, HeartIcon } from "@/components/animated-svg";

<AnimatedIconButton
  icon={HeartIcon}
  label="Like this post"
  onClick={() => like()}
/>
```

### Imperative control

```tsx
import { useRef } from "react";
import { AnimatedIcon, BellIcon } from "@/components/animated-svg";
import type { AnimatedIconHandle } from "@/components/animated-svg";

const ref = useRef<AnimatedIconHandle>(null);

<AnimatedIcon ref={ref} icon={BellIcon} />
<button onClick={() => ref.current?.playClick()}>Play</button>
<button onClick={() => ref.current?.reset()}>Reset</button>
```

## Animation Presets

| Preset   | Interaction        | Description                     |
| -------- | ------------------ | ------------------------------- |
| `fade`   | mount              | Fade in                         |
| `draw`   | mount              | Staggered stroke draw           |
| `wiggle` | hover              | Rotational wiggle               |
| `bounce` | hover              | Vertical bounce                 |
| `pop`    | click              | Scale pop                       |
| `pulse`  | click              | Opacity pulse                   |
| `none`   | any                | No animation                    |

Presets are also exported directly:

```tsx
import { animationPresets } from "@/components/animated-svg";
```

### Custom animations

Pass per-icon overrides via `customAnimations`, or attach a full `AnimationDefinition` to an individual path:

```tsx
const sparkle = {
  variants: {
    idle: { rotate: 0, scale: 1 },
    active: {
      rotate: 180,
      scale: [1, 1.28, 1],
      transition: { duration: 0.65, ease: "easeInOut" },
    },
  },
};

<AnimatedIcon
  icon={HeartIcon}
  mountAnimation="none"
  hoverAnimation="none"
  clickAnimation="none"
  customAnimations={{ pop: sparkle }}
/>
```

## Path-level animations

Each icon is a typed `AnimatedIconDefinition`. Individual parts can declare their own animation:

```tsx
import type { AnimatedIconDefinition } from "@/components/animated-svg";

export const BellIcon: AnimatedIconDefinition = {
  viewBox: "0 0 24 24",
  label: "Bell",
  parts: [
    {
      element: "path",
      props: { d: "M18 8A6 6 0 0 0 6 8c0 7-3 7-3 9h18c0-2-3-2-3-9Z" },
      animation: "draw",
    },
    {
      element: "path",
      props: { d: "M13.73 21a2 2 0 0 1-3.46 0" },
      animation: "fade",
    },
  ],
};
```

### Supported SVG elements

`IconPart.element` supports `path`, `circle`, `line`, `polyline`, `polygon`, `rect`, and `g` (with recursive `children` for groups).

## Project Structure

```text
components/
└── animated-svg/
    ├── AnimatedIcon.tsx      # motion.svg renderer + AnimatedIconButton
    ├── types.ts              # strict public types
    ├── presets.ts            # reusable animation variants
    ├── index.ts              # public exports
    └── icons/
        ├── BellIcon.tsx
        ├── HeartIcon.tsx
        └── ...               # add new icons here
app/
├── layout.tsx                # root layout
└── page.tsx                  # interactive showcase / demo page
```

## Adding a new icon

1. Create `components/animated-svg/icons/MyIcon.tsx` exporting an `AnimatedIconDefinition`.
2. Add path parts with any desired per-part `animation`.
3. Re-export it from `components/animated-svg/index.ts`.

## Reduce motion

The system reads `prefers-reduced-motion` via `useReducedMotion()` and disables decorative motion automatically when the user prefers reduced motion.

## Learn More

- [Motion for React](https://motion.dev)
- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)