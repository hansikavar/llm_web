
import { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContentSection } from "@/components/content-section"
import { ModelCard } from "@/components/model-card"
import { ModelComparison } from "@/components/model-comparison"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Popular LLM Models - LLM Explorer",
  description: "Compare and explore the most popular Large Language Models including GPT, Claude, Gemini, and LLaMA."
}

export default function PopularModelsPage() {
  const models = [
    {
      name: "GPT-4o & GPT-5",
      company: "OpenAI",
      description: "The most advanced conversational AI with multimodal capabilities",
      parameters: "Estimated 1.76T",
      strengths: ["Reasoning", "Coding", "Multimodal"],
      pricing: "$20/month",
      status: "Available",
      color: "green"
    },
    {
      name: "Claude 4 Opus",
      company: "Anthropic",
      description: "Safety-focused AI with excellent reasoning and analysis capabilities",
      parameters: "Undisclosed",
      strengths: ["Safety", "Analysis", "Long context"],
      pricing: "$20/month",
      status: "Available", 
      color: "orange"
    },
    {
      name: "Gemini 2.5 Pro",
      company: "Google",
      description: "Google's flagship model integrated with search and workspace tools",
      parameters: "Undisclosed",
      strengths: ["Integration", "Multimodal", "Real-time info"],
      pricing: "$20/month",
      status: "Available",
      color: "blue"
    },
    {
      name: "LLaMA 3.3",
      company: "Meta",
      description: "Open-source model enabling widespread AI development",
      parameters: "70B",
      strengths: ["Open source", "Customizable", "Research"],
      pricing: "Free",
      status: "Available",
      color: "purple"
    }
  ]

  const comparisonData = [
    { metric: "Reasoning", gpt: 95, claude: 92, gemini: 88, llama: 85 },
    { metric: "Coding", gpt: 90, claude: 85, gemini: 87, llama: 82 },
    { metric: "Creativity", gpt: 88, claude: 90, gemini: 85, llama: 80 },
    { metric: "Safety", gpt: 85, claude: 95, gemini: 87, llama: 78 },
    { metric: "Speed", gpt: 80, claude: 85, gemini: 90, llama: 95 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <PageHeader
        title="Popular Language Models"
        description="Explore and compare the leading AI models shaping our digital future"
        backgroundImage="https://cdn.abacus.ai/images/4c555193-f071-4860-8043-f9f160f10d6a.png"
      />
      
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* Models Grid */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Leading AI Models in 2025</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {models?.map((model, index) => (
              <ModelCard key={index} {...model} />
            )) ?? []}
          </div>
        </ContentSection>

        {/* Model Comparison Chart */}
        <ContentSection className="bg-gray-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Performance Comparison</h2>
          <ModelComparison data={comparisonData} />
        </ContentSection>

        {/* Choosing Guide */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Which Model Should You Choose?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
              <div className="text-center space-y-4">
                <div className="text-3xl">🎯</div>
                <h3 className="text-lg font-semibold text-green-800">For General Use</h3>
                <p className="text-sm text-green-700">GPT-4o offers the best balance of capabilities</p>
                <div className="bg-green-100 rounded-lg p-2">
                  <span className="text-xs font-medium text-green-800">Recommended: GPT-4o</span>
                </div>
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-xl p-6 border-2 border-orange-200">
              <div className="text-center space-y-4">
                <div className="text-3xl">🔒</div>
                <h3 className="text-lg font-semibold text-orange-800">For Safety-Critical Work</h3>
                <p className="text-sm text-orange-700">Claude prioritizes helpful, harmless, and honest responses</p>
                <div className="bg-orange-100 rounded-lg p-2">
                  <span className="text-xs font-medium text-orange-800">Recommended: Claude</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="text-center space-y-4">
                <div className="text-3xl">🔗</div>
                <h3 className="text-lg font-semibold text-blue-800">For Google Integration</h3>
                <p className="text-sm text-blue-700">Gemini works seamlessly with Google Workspace</p>
                <div className="bg-blue-100 rounded-lg p-2">
                  <span className="text-xs font-medium text-blue-800">Recommended: Gemini</span>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="text-center space-y-4">
                <div className="text-3xl">🔓</div>
                <h3 className="text-lg font-semibold text-purple-800">For Development</h3>
                <p className="text-sm text-purple-700">LLaMA offers open-source flexibility and customization</p>
                <div className="bg-purple-100 rounded-lg p-2">
                  <span className="text-xs font-medium text-purple-800">Recommended: LLaMA</span>
                </div>
              </div>
            </div>
          </div>
        </ContentSection>

        {/* Future Models */}
        <ContentSection className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl p-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">What's Coming Next</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="text-center space-y-4">
                <div className="text-4xl">🧠</div>
                <h3 className="text-xl font-semibold">Larger Context</h3>
                <p className="text-gray-700">Models that can process entire books or codebases</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🎯</div>
                <h3 className="text-xl font-semibold">Specialized Models</h3>
                <p className="text-gray-700">Domain-specific AI for medicine, law, and science</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">⚡</div>
                <h3 className="text-xl font-semibold">Faster & Cheaper</h3>
                <p className="text-gray-700">More efficient models with better performance per dollar</p>
              </div>
            </div>
          </div>
        </ContentSection>
      </div>
    </div>
  )
}
