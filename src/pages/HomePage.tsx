import type { BootstrapData } from "@/lib/types";
import { ZentryHero } from "@/components/zentry/ZentryHero";
import { ZentryAbout } from "@/components/zentry/ZentryAbout";
import { ZentryReels } from "@/components/zentry/ZentryReels";
import { ZentryBento } from "@/components/zentry/ZentryBento";
import { ZentryHackathons } from "@/components/zentry/ZentryHackathons";
import { ZentryArtWall } from "@/components/zentry/ZentryArtWall";
import { ZentryContact } from "@/components/zentry/ZentryContact";

export function HomePage({
  data,
  loaderDone,
  totalViews,
}: {
  data: BootstrapData;
  loaderDone: boolean;
  totalViews: number;
}) {
  return (
    <div className="w-full overflow-x-clip">
      <ZentryHero totalViews={totalViews} ready={loaderDone} />
      <ZentryAbout />
      <ZentryReels kaizo={data.media.kaizo} hardware={data.media.hardware} />
      <ZentryBento projects={data.projects} />
      <ZentryHackathons />
      <ZentryArtWall items={data.media.wall} />
      <ZentryContact />
    </div>
  );
}
