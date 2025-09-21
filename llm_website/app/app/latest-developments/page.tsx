
import { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContentSection } from "@/components/content-section"
import { NewsCard } from "@/components/news-card"
import { TrendChart } from "@/components/trend-chart"
import { BreakthroughTimeline } from "@/components/breakthrough-timeline"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Latest Developments - LLM Explorer",
  description: "Stay up-to-date with the latest breakthroughs and developments in Large Language Models."
}

export default function LatestDevelopmentsPage() {
  const recentNews = [
    {
      date: "March 2025",
      title: "GPT-5 Achieves Human-Level Reasoning",
      description: "OpenAI's latest model shows significant improvements in complex reasoning tasks",
      category: "Breakthrough",
      impact: "High",
      source: "OpenAI"
    },
    {
      date: "February 2025", 
      title: "LLaMA 3.3 Matches GPT-4 Performance",
      description: "Meta's open-source model achieves comparable results to proprietary alternatives",
      category: "Open Source",
      impact: "High",
      source: "Meta"
    },
    {
      date: "January 2025",
      title: "Multimodal Models Go Mainstream",
      description: "Vision + language capabilities now standard in all major AI models",
      category: "Technology",
      impact: "Medium",
      source: "Various"
    },
    {
      date: "December 2024",
      title: "AI Agents Show Enterprise Success",
      description: "Autonomous AI agents demonstrate significant productivity gains in business settings",
      category: "Applications",
      impact: "High",
      source: "Enterprise Reports"
    }
  ]

  const trendData = [
    { month: "Jan 2024", models: 12, parameters: 180 },
    { month: "Mar 2024", models: 18, parameters: 250 },
    { month: "Jun 2024", models: 25, parameters: 400 },
    { month: "Sep 2024", models: 32, parameters: 650 },
    { month: "Dec 2024", models: 45, parameters: 850 },
    { month: "Mar 2025", models: 58, parameters: 1200 }
  ]

  const breakthroughs = [
    {
      year: "2024 Q1",
      event: "Claude 3 Opus Released",
      description: "Anthropic's most capable model with 200K context window",
      impact: "Set new standards for AI safety and capability"
    },
    {
      year: "2024 Q2", 
      event: "GPT-4o Launches",
      description: "Multimodal model with real-time voice and vision",
      impact: "Enabled more natural human-AI interaction"
    },
    {
      year: "2024 Q3",
      event: "Open Source Revolution",
      description: "LLaMA 3.1 and other open models match proprietary performance",
      impact: "Democratized access to advanced AI capabilities"
    },
    {
      year: "2024 Q4",
      event: "AI Agents Emerge",
      description: "Models that can take actions and use tools autonomously",
      impact: "Shifted AI from chatbots to autonomous assistants"
    },
    {
      year: "2025 Q1",
      event: "Reasoning Breakthrough", 
      description: "New models show human-level performance on complex reasoning",
      impact: "AI approaches general intelligence in specific domains"
    }
  ]

  const marketStats = [
    { label: "Market Size 2025", value: "$51.8B", growth: "+47% YoY" },
    { label: "Active Models", value: "580+", growth: "+125% YoY" },
    { label: "Daily Users", value: "180M", growth: "+89% YoY" },
    { label: "Enterprise Adoption", value: "73%", growth: "+34% YoY" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <PageHeader
        title="Latest Developments"
        description="Stay current with rapid advances in AI and Large Language Models"
        backgroundImage="https://cdn.abacus.ai/images/2aca09c4-23ba-43b0-9c99-4ed8438df9dc.png"
      />
      
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* Market Stats */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Market Growth in 2025</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {marketStats?.map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <div className="text-3xl font-bold text-indigo-600 mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-green-600 font-medium">{stat.growth}</div>
              </div>
            )) ?? []}
          </div>
        </ContentSection>

        {/* Recent News */}
        <ContentSection className="bg-gray-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Recent Breakthroughs</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {recentNews?.map((news, index) => (
              <NewsCard key={index} {...news} />
            )) ?? []}
          </div>
        </ContentSection>

        {/* Trend Chart */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Growth Trends</h2>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <TrendChart data={trendData} />
          </div>
        </ContentSection>

        {/* Breakthrough Timeline */}
        <ContentSection className="bg-indigo-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Major Milestones</h2>
          <BreakthroughTimeline events={breakthroughs} />
        </ContentSection>

        {/* What's Next */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What to Watch in 2025</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-blue-500">
              <div className="text-center space-y-4">
                <div className="text-4xl">🤖</div>
                <h3 className="text-xl font-semibold text-blue-600">Autonomous Agents</h3>
                <p className="text-gray-700">AI systems that can plan, execute, and adapt without human intervention</p>
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-sm text-blue-800">Expected: Q2 2025</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-500">
              <div className="text-center space-y-4">
                <div className="text-4xl">🧠</div>
                <h3 className="text-xl font-semibold text-green-600">AGI Capabilities</h3>
                <p className="text-gray-700">Models approaching human-level performance across all cognitive tasks</p>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-sm text-green-800">Expected: Q3-Q4 2025</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-purple-500">
              <div className="text-center space-y-4">
                <div className="text-4xl">🌐</div>
                <h3 className="text-xl font-semibold text-purple-600">Embodied AI</h3>
                <p className="text-gray-700">AI integrated with robotics for physical world interaction</p>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-sm text-purple-800">Expected: Late 2025</p>
                </div>
              </div>
            </div>
          </div>
        </ContentSection>

        {/* Research Focus Areas */}
        <ContentSection className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-3xl p-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Current Research Focus</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
              <div className="text-center space-y-4">
                <div className="text-4xl">⚡</div>
                <h3 className="text-xl font-semibold">Efficiency</h3>
                <p className="text-gray-700">Making models faster and more cost-effective</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🎯</div>
                <h3 className="text-xl font-semibold">Accuracy</h3>
                <p className="text-gray-700">Reducing hallucinations and improving reliability</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🔒</div>
                <h3 className="text-xl font-semibold">Safety</h3>
                <p className="text-gray-700">Ensuring AI systems remain aligned and beneficial</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🌍</div>
                <h3 className="text-xl font-semibold">Accessibility</h3>
                <p className="text-gray-700">Making AI available to everyone, everywhere</p>
              </div>
            </div>
          </div>
        </ContentSection>
      </div>
    </div>
  )
}
