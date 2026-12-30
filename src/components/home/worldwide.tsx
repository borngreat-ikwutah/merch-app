import { useRef } from "react";
import { Image } from "@unpic/react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface Region {
  eyebrow: string;
  city: string;
  description: string;
  image: string;
  alt: string;
}

const regions: Region[] = [
  {
    eyebrow: "West Africa",
    city: "Lagos & Accra",
    description:
      "Housewares from independent West African sellers, with local payment options at checkout.",
    image:
      "https://images.pexels.com/photos/41353479/pexels-photo-41353479.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Lagos skyline",
  },
  {
    eyebrow: "East Africa",
    city: "Nairobi & Dar es Salaam",
    description:
      "Kitchen, home, and living pieces from makers in Kenya and Tanzania, priced locally.",
    image:
      "https://images.pexels.com/photos/28977077/pexels-photo-28977077.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Nairobi skyline",
  },
  {
    eyebrow: "United Kingdom",
    city: "London",
    description:
      "British-made decor, lighting, and tableware from London sellers, paid in GBP.",
    image:
      "https://images.pexels.com/photos/34284067/pexels-photo-34284067.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "London skyline",
  },
  {
    eyebrow: "United States",
    city: "New York",
    description:
      "American kitchen essentials and home goods from independent US sellers, in USD.",
    image:
      "https://images.pexels.com/photos/12303622/pexels-photo-12303622.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "New York City skyline",
  },
  {
    eyebrow: "Canada",
    city: "Toronto",
    description:
      "Canadian-made housewares shipped from Toronto and beyond, priced in CAD.",
    image:
      "https://images.pexels.com/photos/457937/pexels-photo-457937.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Toronto skyline with the CN Tower",
  },
  {
    eyebrow: "Europe",
    city: "Paris & Berlin",
    description:
      "Furniture, decor, and lighting from European makers, priced in EUR.",
    image:
      "https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Paris skyline with the Eiffel Tower",
  },
];

/*
 * Scroll-driven expanding-panel animation:
 * the stage is measured in 46 units — the expanded panel takes 21 units and
 * each collapsed panel is clipped to a 5-unit spine (21 + 5×5 = 46).
 * Scroll progress (0→1 over the tall section) walks the active panel from
 * first to last, with every panel's left edge, clip, image parallax, and
 * overlay interpolated between the neighbouring resting states.
 */
const PANEL_COUNT = regions.length;
const EXPANDED_UNITS = 21;
const COLLAPSED_UNITS = 5;
const PANEL_WIDTH_PERCENT = (EXPANDED_UNITS / 46) * 100; // 45.652%
const COLLAPSED_CLIP_PERCENT =
  ((EXPANDED_UNITS - COLLAPSED_UNITS) / EXPANDED_UNITS) * 100; // 76.19%

function panelLeftUnits(index: number, active: number): number {
  if (index < active) return index * COLLAPSED_UNITS;
  if (index === active) return active * COLLAPSED_UNITS;
  return (
    active * COLLAPSED_UNITS +
    EXPANDED_UNITS +
    (index - active - 1) * COLLAPSED_UNITS
  );
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Interpolated value for a panel given its value in two resting states. */
function panelValueAt(
  progress: number,
  index: number,
  collapsedValue: number,
  expandedValue: number,
): number {
  const segments = PANEL_COUNT - 1;
  const activeFloat = Math.min(Math.max(progress * segments, 0), segments);
  const from = Math.min(Math.floor(activeFloat), segments - 1);
  const t = smoothstep(activeFloat - from);

  const valueInState = (active: number) =>
    index === active ? expandedValue : collapsedValue;

  return valueInState(from) + (valueInState(from + 1) - valueInState(from)) * t;
}

function panelLeftAt(progress: number, index: number): number {
  const segments = PANEL_COUNT - 1;
  const activeFloat = Math.min(Math.max(progress * segments, 0), segments);
  const from = Math.min(Math.floor(activeFloat), segments - 1);
  const t = smoothstep(activeFloat - from);

  return (
    panelLeftUnits(index, from) +
    (panelLeftUnits(index, from + 1) - panelLeftUnits(index, from)) * t
  );
}

interface DesktopPanelProps {
  region: Region;
  index: number;
  progress: MotionValue<number>;
  onSelect: (index: number) => void;
}

function DesktopPanel({
  region,
  index,
  progress,
  onSelect,
}: DesktopPanelProps) {
  const transform = useTransform(progress, (v) => {
    const leftPercent = (panelLeftAt(v, index) / EXPANDED_UNITS) * 100;
    return `translate3d(${leftPercent}%, 0, 0)`;
  });

  const clipPath = useTransform(progress, (v) => {
    const clip = panelValueAt(v, index, COLLAPSED_CLIP_PERCENT, 0);
    return `inset(0 ${clip}% 0 0)`;
  });

  const imageTransform = useTransform(progress, (v) => {
    const x = panelValueAt(v, index, -38.095, 0);
    const scale = panelValueAt(v, index, 1.08, 1);
    return `translate3d(${x}%, 0, 0) scale(${scale.toFixed(4)})`;
  });

  const overlayColor = useTransform(progress, (v) => {
    const alpha = panelValueAt(v, index, 0.35, 0.08);
    return `rgba(0, 0, 0, ${alpha.toFixed(3)})`;
  });

  // Collapsed panels sit desaturated; the active panel is full-colour.
  const imageFilter = useTransform(progress, (v) => {
    const saturate = panelValueAt(v, index, 0.3, 1.05);
    return `saturate(${saturate.toFixed(3)})`;
  });

  const titleOpacity = useTransform(progress, (v) =>
    panelValueAt(v, index, 0, 1),
  );
  const spineOpacity = useTransform(progress, (v) =>
    panelValueAt(v, index, 1, 0),
  );

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      style={{
        width: `${PANEL_WIDTH_PERCENT}%`,
        transform,
        clipPath,
      }}
      className="absolute inset-y-0 left-0 cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
    >
      <motion.img
        src={region.image}
        alt={region.alt}
        style={{ transform: imageTransform, filter: imageFilter }}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <motion.div
        style={{ backgroundColor: overlayColor }}
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-8">
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] whitespace-nowrap text-stone-900 uppercase shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {region.eyebrow}
          </span>
        </div>
        {/* Vertical spine label shown while the panel is collapsed */}
        <motion.span
          aria-hidden="true"
          style={{ opacity: spineOpacity }}
          className="absolute top-1/2 left-5 -translate-y-1/2 rotate-180 text-[11px] font-bold tracking-[0.35em] whitespace-nowrap text-white/90 uppercase [writing-mode:vertical-rl]"
        >
          {region.city}
        </motion.span>
        <motion.div
          style={{ opacity: titleOpacity }}
          className="pointer-events-none max-w-xl"
        >
          <h3 className="text-4xl leading-[1.05] font-bold tracking-tight text-white xl:text-5xl">
            {region.city}
          </h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-white/90">
            {region.description}
          </p>
        </motion.div>
      </div>
    </motion.button>
  );
}

export function Worldwide() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const scrollToPanel = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollable = section.offsetHeight - window.innerHeight;
    const target = sectionTop + (index / (PANEL_COUNT - 1)) * scrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full border-y border-stone-200/70 bg-[#FAF7F2] text-stone-900 lg:h-[560vh]"
    >
      {/* Mobile / tablet: horizontal snap-scroll row */}
      <div className="flex w-full flex-col gap-6 py-24 lg:hidden">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-amber-700 uppercase">
            Worldwide sellers
          </p>
          <h2 className="mb-6 text-3xl leading-[1.08] font-bold tracking-tight text-stone-900 sm:text-4xl">
            Delivered from anywhere in the world.
          </h2>
          <p className="mb-6 max-w-xl text-sm leading-relaxed text-stone-600">
            You can use any currency — pay in USD, GBP, EUR, NGN, KES, GHS and
            more. Prices convert automatically at checkout, so you always see
            the total before you pay.
          </p>
        </div>
        <div className="flex w-full gap-3.5 overflow-x-auto px-5 pb-2 snap-x snap-mandatory sm:px-8 scrollbar-hide">
          {regions.map((region) => (
            <article
              key={region.city}
              className="relative h-[440px] w-[88vw] max-w-[400px] shrink-0 snap-center overflow-hidden rounded-none border border-stone-900/10 bg-stone-900 shadow-lg shadow-stone-900/15"
            >
              <Image
                src={region.image}
                alt={region.alt}
                layout="fullWidth"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="relative z-10 flex h-full w-full flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-stone-900 uppercase shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    {region.eyebrow}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl leading-tight font-bold tracking-tight text-white">
                    {region.city}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    {region.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Desktop: scroll-driven expanding panels in a sticky stage */}
      <div className="sticky top-0 hidden h-[100dvh] w-full flex-col justify-center lg:flex">
        <div className="w-full shrink-0 px-8 pt-[84px] pb-6">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-amber-700 uppercase">
            Worldwide sellers
          </p>
          <h2 className="font-manrope text-[42px] leading-[1.08] font-bold tracking-tight text-stone-900">
            Delivered from anywhere in the world.
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-stone-600">
            You can use any currency — pay in USD, GBP, EUR, NGN, KES, GHS and
            more. Prices convert automatically at checkout, so you always see
            the total before you pay.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["USD", "GBP", "EUR", "NGN", "KES", "GHS", "CAD", "TZS"].map(
              (currency) => (
                <span
                  key={currency}
                  className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-semibold text-stone-700"
                >
                  {currency}
                </span>
              ),
            )}
          </div>
        </div>
        <div className="flex min-h-[540px] w-full flex-1 px-8 pb-12">
          <div className="relative h-full w-full overflow-hidden rounded-none border border-stone-900/10 bg-stone-900 shadow-2xl shadow-stone-900/25">
            {regions.map((region, index) => (
              <DesktopPanel
                key={region.city}
                region={region}
                index={index}
                progress={scrollYProgress}
                onSelect={scrollToPanel}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
