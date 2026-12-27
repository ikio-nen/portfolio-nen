declare module "@/components/annnimate/accordion/accordion" {
  import type { ComponentType, ForwardRefExoticComponent, ReactNode, RefAttributes } from "react";
  export interface AccordionItemRenderArgs {
    toggle: () => void;
    isOpen: boolean;
    contentRef: React.RefObject<HTMLDivElement | null>;
    iconRef: React.RefObject<SVGSVGElement | null>;
    verticalBarRef: React.RefObject<SVGLineElement | null>;
  }
  export interface AccordionItemProps {
    children?: ReactNode | ((args: AccordionItemRenderArgs) => ReactNode);
    defaultOpen?: boolean;
    duration?: number;
    ease?: string;
    iconMode?: "both" | "rotate" | "fade";
    iconRotation?: number;
    enableStagger?: boolean;
    staggerDuration?: number;
    staggerDelay?: number;
    staggerEase?: string;
    staggerYPercent?: number;
    staggerStartDelay?: number;
    onOpen?: () => void;
    onClose?: () => void;
  }
  export interface AccordionProps {
    className?: string;
    children?: ReactNode;
    allowMultiple?: boolean;
    duration?: number;
    ease?: string;
    iconMode?: "both" | "rotate" | "fade";
    iconRotation?: number;
  }
  const Accordion: ComponentType<AccordionProps> & {
    Item: ForwardRefExoticComponent<AccordionItemProps & RefAttributes<unknown>>;
  };
  export default Accordion;
}

declare module "@/components/annnimate/ascii-overlay/ascii-overlay" {
  import type { ComponentType } from "react";
  const AsciiOverlay: ComponentType<Record<string, unknown>>;
  export default AsciiOverlay;
}

declare module "@/components/annnimate/curtain-slider/curtain-slider" {
  import type { ComponentType } from "react";
  export interface CurtainSlide {
    src: string;
    alt: string;
    title: string;
    label: string;
  }
  const CurtainSlider: ComponentType<{
    className?: string;
    images?: CurtainSlide[];
    columns?: number;
    duration?: number;
    auto?: number;
    drag?: boolean;
    stagger?: number;
    disable?: string;
    onChange?: (payload: { index: number; direction: number; slide: CurtainSlide }) => void;
  }>;
  export default CurtainSlider;
}

declare module "@/components/annnimate/diagonal-gallery/diagonal-gallery" {
  import type { ComponentType, ForwardRefExoticComponent, RefAttributes } from "react";
  export interface DiagonalPhoto {
    title: string;
    text: string;
    image: string;
    alt: string;
  }
  const DiagonalGallery: ForwardRefExoticComponent<
    {
      className?: string;
      step?: number;
      duration?: number;
      thumb?: number;
      photos?: DiagonalPhoto[];
    } & RefAttributes<unknown>
  >;
  export default DiagonalGallery;
}

declare module "@/components/annnimate/dual-scramble/dual-scramble" {
  import type { ComponentType } from "react";
  const DualScramble: ComponentType<{
    className?: string;
    text?: string;
    as?: "h1" | "h2" | "h3" | "span" | "div";
    trigger?: string;
    duration?: number;
    start?: string;
    color1?: string;
    color2?: string;
  }>;
  export default DualScramble;
}

declare module "@/components/annnimate/echo-headline/echo-headline" {
  import type { ComponentType, ReactNode } from "react";
  const EchoHeadline: ComponentType<{
    className?: string;
    children?: ReactNode;
    copies?: number;
    depth?: number;
    rotateX?: number;
    rotateY?: number;
    rotateZ?: number;
    fade?: "opacity" | "color";
    trigger?: "scrub" | "onEnter";
    scrub?: number;
    hold?: number;
    once?: boolean;
    disable?: string;
  }>;
  export default EchoHeadline;
}

declare module "@/components/annnimate/elastic-divider/elastic-divider" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const ElasticDivider: ForwardRefExoticComponent<
    {
      className?: string;
      color?: string;
      weight?: number;
      frequency?: number;
      damping?: number;
      sensitivity?: number;
      maxAmplitude?: number;
      disable?: string;
    } & RefAttributes<unknown>
  >;
  export default ElasticDivider;
}

declare module "@/components/annnimate/feature-dialog/feature-dialog" {
  import type { ComponentType } from "react";
  const FeatureDialog: ComponentType<{
    className?: string;
    duration?: number;
    ease?: string;
    disable?: string;
    label?: string;
    title?: string;
    tileImage?: { src: string; alt: string };
    sheetTitle?: string;
    sheetText?: string;
    actionLabel?: string;
    mediaImages?: Array<{ src: string; alt: string }>;
    stats?: Array<{ num: string; label: string }>;
    sheetImage?: { src: string; alt: string };
    outro?: string;
  }>;
  export default FeatureDialog;
}

declare module "@/components/annnimate/floating-navbar/floating-navbar" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const FloatingNavbar: ForwardRefExoticComponent<
    {
      className?: string;
      threshold?: number;
      duration?: number;
      ease?: string;
      mode?: "toggle" | "scrub";
      offset?: number;
      mark?: string;
      wordmark?: string;
      links?: Array<{ label: string; href: string }>;
      ctaLabel?: string;
      ctaHref?: string;
      logoHref?: string;
    } & RefAttributes<unknown>
  >;
  export default FloatingNavbar;
}

declare module "@/components/annnimate/gooey-preloader/gooey-preloader" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const GooeyPreloader: ForwardRefExoticComponent<
    {
      className?: string;
      minDuration?: number;
      goo?: number;
      blobs?: number;
      revealDuration?: number;
      pageImage?: { src: string; alt: string };
      headline?: Array<{ text: string; dim: boolean }>;
      brand?: string;
      links?: string[];
      onComplete?: () => void;
    } & RefAttributes<unknown>
  >;
  export default GooeyPreloader;
}

declare module "@/components/annnimate/hover-index/hover-index" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const HoverIndex: ForwardRefExoticComponent<
    {
      className?: string;
      range?: number;
      dim?: number;
      follow?: number;
      projects?: Array<{ name: string; image: string; alt: string; href?: string; meta?: string }>;
    } & RefAttributes<unknown>
  >;
  export default HoverIndex;
}

declare module "@/components/annnimate/image-fly-in/image-fly-in" {
  import type { ComponentType } from "react";
  const ImageFlyIn: ComponentType<{
    className?: string;
    images?: Array<{ src: string; alt: string; aspect?: string; hideMobile?: boolean }>;
    headline?: string;
    support?: string;
    duration?: number;
    depth?: number;
    speed?: number;
    scrollBoost?: number;
    pan?: number;
    holeBuffer?: number;
  }>;
  export default ImageFlyIn;
}

declare module "@/components/annnimate/magnetic-tag-cloud/magnetic-tag-cloud" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const MagneticTagCloud: ForwardRefExoticComponent<
    {
      className?: string;
      tags?: Array<{ label: string; href?: string; color?: string }>;
      gap?: number;
      maxRows?: number;
      hoverRadius?: number;
      hoverStrength?: number;
      spin?: number;
      repelRadius?: number;
      repelStrength?: number;
      stiffness?: number;
      damping?: number;
      throwStrength?: number;
      disable?: string;
    } & RefAttributes<unknown>
  >;
  export default MagneticTagCloud;
}

declare module "@/components/annnimate/multi-level-drawer-menu/multi-level-drawer-menu" {
  import type { ComponentType } from "react";
  const MultiLevelDrawerMenu: ComponentType<{
    className?: string;
    duration?: number;
    ease?: string;
    stagger?: number;
    panelBg?: string;
    logo?: string;
    primaries?: Array<{ id: string; label: string }>;
    sublists?: Record<string, Array<string | { label: string; href: string }>>;
    secondaryLinks?: Array<{ label: string; href: string }>;
    cards?: Array<{ src: string; alt: string; label: string; href?: string }>;
    heroEyebrow?: string;
    heroHeading?: string;
    heroSub?: string;
    heroImage?: string;
  }>;
  export default MultiLevelDrawerMenu;
}

declare module "@/components/annnimate/pricing/pricing" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  export interface PricingPlan {
    name: string;
    nameClass?: string;
    monthly: number;
    yearly: number;
    popular?: boolean;
    features: string[];
    ctaLabel: string;
    ctaHref?: string;
  }
  const Pricing: ForwardRefExoticComponent<
    {
      className?: string;
      title?: string;
      logoSrc?: string;
      logoAlt?: string;
      plans?: PricingPlan[];
      rollDuration?: number;
      digitStagger?: number;
      toggleDuration?: number;
      shimmerDuration?: number;
      savingsLabel?: string;
      defaultPeriod?: "monthly" | "yearly";
      currency?: string;
      showSavingsChip?: boolean;
      ease?: string;
      disable?: string;
    } & RefAttributes<unknown>
  >;
  export default Pricing;
}

declare module "@/components/annnimate/process-rail/process-rail" {
  import type { ComponentType } from "react";
  const ProcessRail: ComponentType<{
    className?: string;
    steps?: Array<{ num?: string; title: string; text: string; image?: string; alt?: string }>;
    [key: string]: unknown;
  }>;
  export default ProcessRail;
}

declare module "@/components/annnimate/rotating-words/rotating-words" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const RotatingWords: ForwardRefExoticComponent<
    {
      className?: string;
      words?: string[];
      scrub?: boolean;
      spin?: number;
      settle?: number;
      step?: number;
      hold?: number;
      snap?: boolean;
      snapDelay?: number;
      start?: string;
      once?: boolean;
      nav?: boolean;
      blur?: number;
      disable?: string;
    } & RefAttributes<unknown>
  >;
  export default RotatingWords;
}

declare module "@/components/annnimate/scale-slider/scale-slider" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const ScaleSlider: ForwardRefExoticComponent<
    {
      className?: string;
      images?: string[];
      direction?: "rtl" | "ltr";
      count?: "auto" | number;
      minScale?: number;
      autoplay?: number;
      drag?: number;
      scroll?: number;
      focusY?: number;
      radius?: number;
      parallax?: number;
    } & RefAttributes<unknown>
  >;
  export default ScaleSlider;
}

declare module "@/components/annnimate/split-flap-board/split-flap-board" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const SplitFlapBoard: ForwardRefExoticComponent<
    {
      className?: string;
      duration?: number;
      stagger?: number;
      cycles?: number;
      bounce?: number;
      columns?: number;
      disable?: string;
      sets?: string[][];
    } & RefAttributes<unknown>
  >;
  export default SplitFlapBoard;
}

declare module "@/components/annnimate/stacking-cards/stacking-cards" {
  import type { ForwardRefExoticComponent, RefAttributes } from "react";
  const StackingCards: ForwardRefExoticComponent<
    {
      className?: string;
      cards?: Array<{ src: string; alt: string; label: string }>;
      ariaLabel?: string;
      stepHeight?: number;
      scrub?: number;
      tilt?: number;
      zoom?: number;
      drop?: number;
      drift?: number;
      shrink?: number;
      shade?: number;
      radius?: number;
      labelDelay?: number;
      disable?: string;
    } & RefAttributes<unknown>
  >;
  export default StackingCards;
}

declare module "@/components/annnimate/text-reveal/text-reveal" {
  import type { ComponentType, ReactNode } from "react";
  const TextReveal: ComponentType<{
    as?: "div" | "span" | "h1" | "h2" | "h3" | "p";
    className?: string;
    children?: ReactNode;
    type?: "lines" | "words" | "chars";
    start?: string;
    end?: string;
    scrub?: boolean | number;
    duration?: number;
    stagger?: number;
    ease?: string;
    yPercent?: number;
    markers?: boolean;
    onComplete?: () => void;
  }>;
  export default TextReveal;
}
