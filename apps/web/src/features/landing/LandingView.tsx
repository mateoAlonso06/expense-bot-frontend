import { ChannelsSection } from "./components/ChannelsSection";
import { CtaSection } from "./components/CtaSection";
import { FaqSection } from "./components/FaqSection";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { InputModesSection } from "./components/InputModesSection";
import { PanelPreviewSection } from "./components/PanelPreviewSection";
import { SiteFooter } from "./components/SiteFooter";

/** Public landing page, from design/screens/landing/Landing.dc.html (idea 2). */
export function LandingView() {
  return (
    <div className="overflow-x-clip">
      <HeroSection />
      <main>
        <HowItWorksSection />
        <InputModesSection />
        <PanelPreviewSection />
        <ChannelsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
