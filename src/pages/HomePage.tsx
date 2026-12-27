import type { BootstrapData } from "@/lib/types";
import { ZentryHero } from "@/components/zentry/ZentryHero";
import { ZentryAbout } from "@/components/zentry/ZentryAbout";
import { ZentryBento } from "@/components/zentry/ZentryBento";
import { ZentryReels } from "@/components/zentry/ZentryReels";
import { ZentryStory } from "@/components/zentry/ZentryStory";
import { ZentryContact } from "@/components/zentry/ZentryContact";

export function HomePage({
  data,
  totalViews,
}: {
  data: BootstrapData;
  loaderDone: boolean;
  totalViews: number;
}) {
  return (
    <div className="w-full overflow-x-clip">
      <ZentryHero totalViews={totalViews} />
      <ZentryAbout />
      <ZentryBento projects={data.projects} />
      <ZentryReels kaizo={data.media.kaizo} hardware={data.media.hardware} />
      <ZentryStory />
      <ZentryContact />
    </div>
  );
}
