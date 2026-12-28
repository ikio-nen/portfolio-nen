import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-mono-label text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap",
  {
    variants: {
      variant: {
        primary: "bg-paper text-ink hover:bg-lime border border-paper",
        lime: "border border-lime text-lime bg-lime/10 hover:bg-lime hover:text-ink",
        crimson: "border border-crimson text-paper bg-crimson/20 hover:bg-crimson hover:text-ink",
        outline: "border border-white/25 text-paper bg-ink/50 hover:border-lime hover:text-lime",
        ghost: "text-mist/65 hover:text-paper hover:bg-white/5",
      },
      size: {
        sm: "px-3 py-1.5 text-[10px] min-h-[32px]",
        md: "px-4 py-2.5 min-h-[40px]",
        lg: "px-6 py-3 min-h-[44px]",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-mono-label text-[10px] font-semibold px-2 py-0.5 border whitespace-nowrap",
  {
    variants: {
      tone: {
        live: "border-lime text-lime bg-lime/12",
        wip: "border-crimson text-crimson bg-crimson/12",
        neutral: "border-white/25 text-paper bg-white/5",
        muted: "border-white/15 text-mist/60 bg-ink/40",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full bg-ink/80 border border-white/20 px-3.5 py-2.5 text-base text-paper placeholder:text-mist/40 focus:border-lime focus:outline-none transition-colors",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full bg-ink/80 border border-white/20 px-3.5 py-2.5 text-base text-paper placeholder:text-mist/40 focus:border-lime focus:outline-none transition-colors resize-y",
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "w-full bg-surface-deep border border-white/20 px-3.5 py-2.5 text-base text-paper focus:border-lime focus:outline-none transition-colors",
        className
      )}
      {...props}
    />
  );
}
