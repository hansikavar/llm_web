
import { HeroSection } from "@/components/hero-section"
import { FeaturesOverview } from "@/components/features-overview"
import { QuickStats } from "@/components/quick-stats"
import { GetStarted } from "@/components/get-started"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <QuickStats />
      <FeaturesOverview />
      <GetStarted />
    </div>
  )
}
