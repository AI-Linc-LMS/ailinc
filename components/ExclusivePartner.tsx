"use client";

import Image from "next/image";
import { Reveal, Words } from "./ui";
import { exclusivePartner } from "@/lib/content";

/**
 * Exclusive partner — a single card, set apart from the client logo
 * strip that follows. The whole card links out to the partner's site.
 */
export default function ExclusivePartner() {
  const { name, body, logo, href } = exclusivePartner;

  return (
    // -mb-px overlaps the next light section, so the dark page background
    // can't show through as a hairline at fractional heights.
    <section
      id="partner"
      data-brand-theme="light"
      className="relative z-30 -mb-px bg-paper px-6 pt-16 pb-10 text-brand-deep sm:pt-22"
    >
      <div className="mx-auto max-w-[960px] text-center">
        <Reveal>
          <span className="eyebrow text-brand-2">In partnership with</span>
        </Reveal>
        <h2 className="display mt-3.5 text-[clamp(2rem,4.4vw,3.4rem)]">
          <Words text="Our Exclusive Partner" />
        </h2>

        <Reveal delay={0.1} className="mt-10">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-6 rounded-3xl bg-white px-6 py-7 outline-none transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_-18px_rgba(35,86,214,0.4)] focus-visible:ring-2 focus-visible:ring-brand md:flex-row md:gap-14 md:px-9 md:text-left"
          >
            <Image
              src={logo}
              alt=""
              width={1024}
              height={790}
              sizes="170px"
              loading="eager"
              className="h-auto w-[150px] shrink-0 md:ml-2 md:w-[170px]"
            />
            <span className="block flex-1">
              <span className="display block text-[2rem]">{name}</span>
              <span className="mt-2.5 block text-[0.95rem] leading-relaxed text-brand-deep/70">
                {body}
              </span>
            </span>
            <span className="w-full shrink-0 rounded-full bg-brand-deep px-6 py-3.5 text-center text-sm font-medium text-paper transition-colors duration-300 group-hover:bg-brand md:w-auto">
              Visit website <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
