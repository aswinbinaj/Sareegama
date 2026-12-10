import { SiteShell } from "@/components/layout/SiteShell";
import { CraftHighlights } from "@/components/sections/CraftHighlights";
import { Hero } from "@/components/sections/Hero";
import { OurStory } from "@/components/sections/OurStory";
import { SignatureEdit } from "@/components/sections/SignatureEdit";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <CraftHighlights />
      <SignatureEdit />
      <OurStory />
    </SiteShell>
  );
}
