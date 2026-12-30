import { Link } from "@tanstack/react-router";
import { Image } from "@unpic/react";
import { ArrowUp } from "@phosphor-icons/react";
import { motion } from "framer-motion";

interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const columns: FooterColumn[] = [
  {
    heading: "Shop",
    links: [
      { label: "Kitchen & Dining", href: "/categories/kitchen-dining" },
      { label: "Furniture", href: "/categories/furniture" },
      { label: "Bedding & Bath", href: "/categories/bedding-bath" },
      { label: "Decor & Lighting", href: "/categories/decor-lighting" },
      {
        label: "Storage & Organization",
        href: "/categories/storage-organization",
      },
      { label: "Appliances", href: "/categories/appliances" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/" },
      { label: "New arrivals", href: "/" },
      { label: "Careers", href: "/" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help center", href: "/" },
      { label: "Shipping & returns", href: "/" },
      { label: "Contact us", href: "/" },
      { label: "FAQs", href: "/" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: "/" },
      { label: "Terms of service", href: "/" },
      { label: "Cookie policy", href: "/" },
    ],
  },
];

const linkClasses =
  "text-sm text-gray-600 hover:text-black transition-colors w-fit";

function FooterColumnNav({ heading, links }: FooterColumn) {
  return (
    <nav aria-label={heading} className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-black">{heading}</h3>
      {links.map((link) => (
        <Link key={link.label} to={link.href} className={linkClasses}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-white px-6 pt-16 sm:px-[60px]">
      <div className="flex flex-col gap-12 border-t border-subtle-100 pt-12">
        {/* Brand + link columns */}
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col items-start gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-2xl font-bold tracking-tight text-black uppercase"
              aria-label="AOD Stores home"
            >
              <Image
                src="/favicon.svg"
                alt="AOD Stores Logo"
                width={30}
                height={30}
              />
              AOD Stores
            </Link>
            <a
              href="mailto:support@aodstores.com"
              className="text-sm text-gray-600 transition-colors hover:text-black"
            >
              support@aodstores.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {columns.map((column) => (
              <FooterColumnNav key={column.heading} {...column} />
            ))}
          </div>
        </div>

        {/* Legal note */}
        <p className="max-w-3xl text-xs leading-relaxed text-gray-500">
          AOD Stores is a marketplace connecting independent housewares sellers
          with buyers. Product availability, pricing, and delivery timelines
          vary by seller, and orders are fulfilled by the seller listed on each
          product.
        </p>

        {/* Bottom row */}
        <div className="flex items-center justify-between border-t border-subtle-100 pt-6 text-sm text-gray-600">
          <span>© AOD Stores {year}. All rights reserved.</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 font-medium transition-colors hover:text-black"
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Giant outlined wordmark with animated lighting */}
        <div
          aria-hidden="true"
          className="relative overflow-hidden select-none"
        >
          {/* Ambient glows */}
          <div className="footer-wordmark-glow pointer-events-none absolute -top-10 left-[8%] h-48 w-72 rounded-full bg-amber-200/50 blur-3xl" />
          <div
            className="footer-wordmark-glow pointer-events-none absolute -right-6 -bottom-14 h-52 w-80 rounded-full bg-stone-300/40 blur-3xl"
            style={{ animationDelay: "-2.5s" }}
          />
          {/* Travelling light beam */}
          <div className="footer-wordmark-beam pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent blur-xl" />

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 48, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Soft halo behind the letters */}
            <p className="absolute inset-0 scale-[1.02] text-center text-[19vw] leading-[0.85] font-extrabold tracking-tight whitespace-nowrap text-black/15 uppercase blur-md">
              AOD Stores
            </p>
            {/* Moving light sheen through the glyphs */}
            <p className="footer-wordmark-sheen absolute inset-0 text-center text-[19vw] leading-[0.85] font-extrabold tracking-tight whitespace-nowrap uppercase">
              AOD Stores
            </p>
            {/* Crisp stroked outline with an embossed, lit edge */}
            <p
              className="relative text-center text-[19vw] leading-[0.85] font-extrabold tracking-tight whitespace-nowrap text-transparent uppercase [filter:drop-shadow(0_1px_0_rgba(255,255,255,0.9))_drop-shadow(0_10px_24px_rgba(0,0,0,0.12))]"
              style={{ WebkitTextStroke: "2px rgba(25,25,25,0.85)" }}
            >
              AOD Stores
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
