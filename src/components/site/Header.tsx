import FloatingNavbar from "@/components/annnimate/floating-navbar/floating-navbar";
import MultiLevelDrawerMenu from "@/components/annnimate/multi-level-drawer-menu/multi-level-drawer-menu";

interface HeaderProps {
  onOpenCmd?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
}

export function Header(_props: HeaderProps) {
  return (
    <>
      <FloatingNavbar
        threshold={90}
        duration={0.42}
        mode="toggle"
        offset={12}
        mark="I"
        wordmark="IKIO"
        links={[
          { label: "Work", href: "/#work" },
          { label: "Videos", href: "/#videos" },
          { label: "Hackathons", href: "/#hackathons" },
          { label: "GitHub", href: "/#github" },
        ]}
        ctaLabel="Contact"
        ctaHref="/#contact"
      />

      <MultiLevelDrawerMenu
        panelBg="#EFE6D2"
        logo="IKIO"
        primaries={[
          { id: "work", label: "Work" },
          { id: "videos", label: "Videos" },
          { id: "hackathons", label: "Hackathons" },
          { id: "art", label: "Art Wall" },
          { id: "contact", label: "Contact" },
        ]}
        sublists={{
          work: ["MERLIN", "lumos.", "Jodiac Studio", "Arambh Health", "Solhustle", "KAVACH"],
          videos: ["Featured Slider", "Reels Strip", "Kaizo 16:9", "Hardware 9:16"],
          hackathons: ["Devfolio Board", "Journey Rail", "Teams"],
          art: ["Indian Stamps", "Seedhe Maut", "Nanku Posters"],
          contact: ["Email", "GitHub", "Collab Scope", "FAQ"],
        }}
        secondaryLinks={[
          { label: "GitHub", href: "https://github.com/ikio-nen" },
          { label: "Email", href: "mailto:saswatahowladar@gmail.com" },
          { label: "/admin CMS", href: "/admin" },
        ]}
        cards={[
          {
            src: "/assets/sites/merlin.png",
            alt: "MERLIN live screenshot",
            label: "MERLIN — Falacy Labs",
          },
          {
            src: "/assets/art/devfolio-recapped.jpg",
            alt: "Devfolio Recapped 2026",
            label: "Devfolio · Top 9%",
          },
        ]}
      />
    </>
  );
}
