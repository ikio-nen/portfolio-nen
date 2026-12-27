import { useState } from "react";
import { Github, Mail, MessageSquare } from "lucide-react";
import { AnimatedTitle } from "@/components/zentry/AnimatedTitle";
import { ZentryButton } from "@/components/zentry/ZentryButton";
import { ContactConsole } from "@/components/site/ContactConsole";

export function ZentryContact() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section id="contact" className="w-full bg-[#DFDFF0] px-4 sm:px-8 py-20 sm:py-28">
      <div className="relative mx-auto max-w-[1320px] rounded-2xl bg-[#010101] py-20 sm:py-28 px-6 sm:px-10 text-[#F0F2FA] overflow-hidden">
        {/* Left Angled Art Cutouts (desktop) */}
        <div className="hidden lg:block absolute -left-16 top-0 h-full w-64 overflow-hidden pointer-events-none">
          <div className="contact-clip-1 absolute top-6 left-4 w-56 h-56 overflow-hidden">
            <img
              src="/assets/art/indian-artworks/1d64e6979af5a158ddd330ae43f626424e7ffef8fcdd5c4256536f049d0b0a2d.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="size-full object-cover opacity-80"
            />
          </div>
          <div className="contact-clip-2 absolute bottom-6 left-10 w-52 h-52 overflow-hidden">
            <img
              src="/assets/art/nanku/2443330778b8fb5d26211ee784a4e9ee085678ca33983de784a39856b032272d.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="size-full object-cover opacity-75"
            />
          </div>
        </div>

        {/* Right Angled Art Cutout (desktop) */}
        <div className="hidden lg:block absolute -right-12 -top-8 w-72 h-full overflow-hidden pointer-events-none">
          <div className="sword-clip-1 absolute top-16 right-4 w-64 h-80 overflow-hidden">
            <img
              src="/assets/art/seedhe-maut/bd91d6e925b2b679cff3978420377d31df88addd79884a5d1dd1521ea5aa9d1c.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="size-full object-cover opacity-85"
            />
          </div>
        </div>

        {/* Center Headline & Actions */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
          <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EDFF66] mb-5">
            Open to Hackathons · Collabs · Kaizo Edits
          </p>

          <AnimatedTitle
            lines={["LET'S BUILD", "SOMETHING", "UNFORGETTABLE"]}
            className="text-[48px] sm:text-[72px] lg:text-[90px] text-[#F0F2FA]"
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ZentryButton
              id="contact-email-btn"
              title="Email Me"
              href="mailto:saswatahowladar@gmail.com"
              leftIcon={<Mail className="w-4 h-4" />}
            />
            <button
              type="button"
              onClick={() => setFormOpen((v) => !v)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F0F2FA] hover:border-[#EDFF66] hover:text-[#EDFF66] cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              {formOpen ? "Hide Message Form" : "Send Message to D1"}
            </button>
            <a
              href="https://github.com/ikio-nen"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-black/50 px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#DFDFF2] hover:border-[#5724FF] hover:text-[#EDFF66]"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>

          {formOpen && (
            <div className="mt-10 w-full max-w-xl text-left rounded-xl border border-white/15 bg-[#0C0C0F]/95 p-5 sm:p-6">
              <ContactConsole />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
