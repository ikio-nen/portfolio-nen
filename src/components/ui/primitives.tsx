import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-mono-label text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap",
  {
    variants: {
      variant: {
        primary: "bg-[#F5F5F0] text-black hover:bg-[#D4AF37] hover:text-black border border-[#F5F5F0]",
        gold: "border border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37] hover:text-black",
        crimson: "border border-[#C41E3A] text-[#F5F5F0] bg-[#C41E3A]/20 hover:bg-[#C41E3A] hover:text-white",
        outline: "border border-white/25 text-[#F5F5F0] bg-black/50 hover:border-[#D4AF37] hover:text-[#D4AF37]",
        ghost: "text-[#A3A098] hover:text-[#F5F5F0] hover:bg-white/5",
      },
      size: {
        sm: "px-3 py-1.5 text-[10px]",
        md: "px-4 py-2.5",
        lg: "px-6 py-3",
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
  "inline-flex items-center gap-1.5 font-mono-label text-[9.5px] font-semibold px-2 py-0.5 border whitespace-nowrap",
  {
    variants: {
      tone: {
        live: "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/12",
        wip: "border-[#C41E3A] text-[#F26378] bg-[#C41E3A]/16",
        neutral: "border-white/25 text-[#F5F5F0] bg-white/5",
        muted: "border-white/15 text-[#A3A098] bg-black/40",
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
        "w-full bg-black/80 border border-white/20 px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#78756E] focus:border-[#D4AF37] focus:outline-none transition-colors",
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
        "w-full bg-black/80 border border-white/20 px-3.5 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#78756E] focus:border-[#D4AF37] focus:outline-none transition-colors resize-y",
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
        "w-full bg-[#09090B] border border-white/20 px-3.5 py-2.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none transition-colors",
        className
      )}
      {...props}
    />
  );
}
