import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// Force reduced-motion ON so Motion runs no JS animation in tests.
// This keeps renders deterministic and lets us assert structure/attributes.
vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => true,
  };
});
