import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ZentryButtonProps {
  id?: string;
  title: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function ZentryButton({
  id,
  title,
  leftIcon,
  rightIcon,
  className,
  href,
  target,
  onClick,
  type = "button",
}: ZentryButtonProps) {
  const inner = (
    <>
      {leftIcon}
      <span className="relative inline-flex overflow-hidden font-zsans text-[12px] font-semibold uppercase tracking-[0.08em]">
        <span className="translate-y-0 skew-y-0 transition duration-400 group-hover:translate-y-[-160%] group-hover:skew-y-12">
          {title}
        </span>
        <span
          aria-hidden="true"
          className="absolute translate-y-[164%] skew-y-12 transition duration-400 group-hover:translate-y-0 group-hover:skew-y-0"
        >
          {title}
        </span>
      </span>
      {rightIcon}
    </>
  );

  const classes = cn(
    "group relative z-10 inline-flex w-fit cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-[#EDFF66] px-6 py-3 text-[#010101] min-h-[44px] transition-colors",
    className
  );

  if (href) {
    return (
      <a
        id={id}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <button id={id} type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
