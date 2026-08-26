import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AnimatedIcon, AnimatedIconButton } from "./AnimatedIcon";
import { animationPresets, getAnimationDefinition } from "./presets";
import { BellIcon } from "./icons/BellIcon";
import { HeartIcon } from "./icons/HeartIcon";
import { UserIcon } from "./icons/UserIcon";

describe("AnimatedIcon snapshot", () => {
  it("renders an inline <svg> with the icon's viewBox and label", () => {
    const { container } = render(
      <AnimatedIcon icon={UserIcon} size={32} title="Current user" />,
    );

    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg!.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(svg!.getAttribute("width")).toBe("32");
    expect(svg!.getAttribute("height")).toBe("32");
    expect(svg!.getAttribute("xmlns")).toBe("http://www.w3.org/2000/svg");
  });

  it("renders every part of a multi-part icon", () => {
    const { container } = render(<AnimatedIcon icon={BellIcon} />);
    const paths = container.querySelectorAll("path");
    expect(paths.length).toBe(2); // bell dome + clapper
  });

  it("renders nested groups inside an icon", () => {
    const { container } = render(
      <AnimatedIcon
        icon={{
          viewBox: "0 0 24 24",
          label: "Grouped",
          parts: [
            {
              element: "g",
              props: {},
              children: [
                { element: "circle", props: { cx: "12", cy: "12", r: "4" } },
              ],
            },
          ],
        }}
      />,
    );
    expect(container.querySelector("svg g circle")).not.toBeNull();
  });
});

describe("draw-solid regression", () => {
  it("the draw preset drives strokeDashoffset and never uses Motion pathLength", () => {
    const preset = animationPresets.draw;
    const idle = preset.variants.idle as Record<string, unknown>;
    const active = preset.variants.active as Record<string, unknown>;

    // Guard against the original bug: Motion's pathLength feature left a
    // persistent dashed stroke that rendered icons partially. Our draw preset
    // must instead control strokeDashoffset and end at a solid stroke.
    expect(idle.strokeDashoffset).toBe(1000);
    expect(active.strokeDashoffset).toBe(0);
    expect("pathLength" in idle).toBe(false);
    expect("pathLength" in active).toBe(false);
  });

  it("renders a draw-animated part with a full-length solid dash", () => {
    const { container } = render(
      <AnimatedIcon icon={HeartIcon} mountAnimation="draw" />,
    );
    const path = container.querySelector<SVGPathElement>("svg path");
    expect(path).not.toBeNull();

    // Reduced-motion renders the final solid state: one dash covering the
    // whole path — never a 1px repeating dash that looks partially drawn.
    expect(path!.getAttribute("stroke-dasharray")).toBe("1000");
  });

  it("the full draw definition settles on opacity 1 at offset 0", () => {
    const combined = getAnimationDefinition("draw");
    const active = combined.variants.active as Record<string, unknown>;
    expect(active.strokeDashoffset).toBe(0);
    expect(active.opacity).toBe(1);
  });
});

describe("AnimatedIcon accessibility", () => {
  it("exposes the icon label as the SVG title", () => {
    render(<AnimatedIcon icon={BellIcon} title="Notifications" />);
    expect(screen.getByTitle("Notifications")).toBeInTheDocument();
  });
});

describe("AnimatedIconButton accessibility", () => {
  it("renders a semantic button with an accessible name", () => {
    render(<AnimatedIconButton icon={HeartIcon} label="Add to favourites" />);
    const button = screen.getByRole("button", {
      name: "Add to favourites",
    });
    expect(button).toBeInTheDocument();
  });

  it("marks the inner icon aria-hidden so the label is not doubled", () => {
    const { container } = render(
      <AnimatedIconButton icon={HeartIcon} label="Like" />,
    );
    const iconSvg = container.querySelector<SVGSVGElement>(
      '[aria-hidden="true"]',
    );
    expect(iconSvg).not.toBeNull();
  });

  it("fires onClick when activated", async () => {
    const onClick = vi.fn();
    render(<AnimatedIconButton icon={BellIcon} label="Ring" onClick={onClick} />);
    await userEvent.click(screen.getByRole("button", { name: "Ring" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
