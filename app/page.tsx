"use client";

import { useRef } from "react";
import type { AnimationDefinition } from "@/components/animated-svg";

import {
  AnimatedIcon,
  AnimatedIconButton,
  BellIcon,
  CheckIcon,
  HeartIcon,
  HomeIcon,
  MailIcon,
  MenuIcon,
  SearchIcon,
  SettingsIcon,
  StarIcon,
  UserIcon,
  XIcon,
} from "@/components/animated-svg";
import type { AnimatedIconHandle } from "@/components/animated-svg";

const customSparkle: AnimationDefinition = {
  variants: {
    idle: { rotate: 0, scale: 1 },
    active: {
      rotate: 180,
      scale: [1, 1.28, 1],
      transition: { duration: 0.65, ease: "easeInOut" },
    },
  },
};

export default function Home() {
  const bellRef = useRef<AnimatedIconHandle>(null);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f4] text-[#171717]">
      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10 sm:py-12">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-xl bg-[#171717] text-[#f7f7f4]">
              <AnimatedIcon icon={HeartIcon} size={16} mountAnimation="none" hoverAnimation="pulse" title="Motion SVG" />
            </span>
            motion / svg
          </div>
          <span className="rounded-full border border-black/10 px-3 py-1.5 text-xs text-black/55">
            production-ready primitives
          </span>
        </nav>

        <section className="grid gap-14 pb-20 pt-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pt-28">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#e2533f]">
              Animated SVG system
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[.98] tracking-[-.06em] sm:text-7xl">
              Icons that feel <span className="text-[#e2533f]">alive.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-black/55">
              A typed, composable foundation for inline SVG motion in Next.js. Mount, hover, tap, and imperative sequences—without transient React state.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3 text-sm">
              <AnimatedIconButton
                icon={BellIcon}
                label="Play bell animation"
                ref={bellRef}
                mountAnimation="draw"
                hoverAnimation="wiggle"
                clickAnimation="pop"
                className="flex h-11 items-center gap-2 rounded-full bg-[#171717] px-5 font-medium text-white transition-transform hover:-translate-y-0.5"
                onClick={() => undefined}
              />
              <button
                type="button"
                onClick={() => bellRef.current?.playClick()}
                className="h-11 rounded-full border border-black/15 px-5 font-medium transition-colors hover:bg-white"
              >
                Replay with ref
              </button>
              <button
                type="button"
                onClick={() => bellRef.current?.reset()}
                className="h-11 px-2 text-black/45 underline decoration-black/20 underline-offset-4 hover:text-black"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="relative flex min-h-[360px] items-center justify-center rounded-[2rem] bg-[#e9e8e0] p-8">
            <div className="absolute left-7 top-7 text-xs font-medium text-black/35">01 / interactive surface</div>
            <div className="absolute bottom-7 right-7 max-w-[150px] text-right text-xs leading-5 text-black/40">
              prefers-reduced-motion is respected automatically
            </div>
            <div className="flex items-center gap-5 rounded-3xl bg-[#f7f7f4] px-8 py-7 shadow-[0_20px_60px_rgba(0,0,0,.08)]">
              <AnimatedIcon
                icon={BellIcon}
                size={76}
                strokeWidth={1.25}
                mountAnimation="draw"
                hoverAnimation="wiggle"
                clickAnimation="pop"
                className="text-[#e2533f]"
                title="Animated notification bell"
              />
              <div>
                <p className="text-sm font-semibold">New notification</p>
                <p className="mt-1 text-xs text-black/45">Click, hover, or tap the bell</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-black/10 py-12">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/35">Preset gallery</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Small API. Rich motion.</h2>
            </div>
            <code className="hidden text-xs text-black/35 sm:block">motion/react</code>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <PresetCard label="fade / draw" detail="Mount sequence">
              <AnimatedIcon icon={HeartIcon} size={44} mountAnimation="draw" hoverAnimation="pulse" clickAnimation="pop" className="text-[#e2533f]" />
            </PresetCard>
            <PresetCard label="wiggle / pop" detail="Hover + tap">
              <AnimatedIconButton icon={BellIcon} label="Try wiggle and pop" size={44} mountAnimation="fade" hoverAnimation="wiggle" clickAnimation="pop" className="rounded-2xl bg-[#f7f7f4] p-4 text-[#171717]" />
            </PresetCard>
            <PresetCard label="custom definition" detail="User-defined variant">
              <AnimatedIcon icon={HeartIcon} size={44} mountAnimation="none" hoverAnimation="none" clickAnimation="none" customAnimations={{ pop: customSparkle }} className="text-[#e2533f]" />
            </PresetCard>
          </div>
        </section>

        <section className="border-t border-black/10 py-12">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-black/35">Icon library</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">One definition each. Hover, tap, and run.</h2>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            <IconTile icon={UserIcon} label="User" />
            <IconTile icon={SettingsIcon} label="Settings" />
            <IconTile icon={SearchIcon} label="Search" />
            <IconTile icon={StarIcon} label="Star" />
            <IconTile icon={HomeIcon} label="Home" />
            <IconTile icon={MenuIcon} label="Menu" />
            <IconTile icon={CheckIcon} label="Check" />
            <IconTile icon={MailIcon} label="Mail" />
            <IconTile icon={XIcon} label="Close" />
            <IconTile icon={HeartIcon} label="Heart" />
          </div>
        </section>

        <footer className="flex flex-col gap-2 border-t border-black/10 pt-6 text-xs text-black/40 sm:flex-row sm:justify-between">
          <span>Inline SVG · Strict TypeScript · No animation state</span>
          <span>Built for hundreds of icons</span>
        </footer>
      </div>
    </main>
  );
}

function IconTile({ icon, label }: { icon: typeof UserIcon; label: string }) {
  return (
    <button
      type="button"
      aria-label={`${label} icon`}
      className="flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white/50 text-black/60 transition-colors hover:border-[#e2533f]/30 hover:text-[#e2533f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2533f]"
    >
      <AnimatedIcon
        icon={icon}
        size={28}
        mountAnimation="draw"
        hoverAnimation="wiggle"
        clickAnimation="pop"
        className=""
      />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

function PresetCard({ children, label, detail }: { children: React.ReactNode; label: string; detail: string }) {
  return (
    <div className="flex min-h-40 flex-col justify-between rounded-3xl border border-black/10 bg-white/50 p-5">
      <div className="flex size-20 items-center justify-center rounded-2xl bg-[#e9e8e0]">{children}</div>
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="mt-1 text-xs text-black/40">{detail}</p>
      </div>
    </div>
  );
}
