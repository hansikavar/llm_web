
import { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContentSection } from "@/components/content-section"
import { EthicsCard } from "@/components/ethics-card"
import { FuturePrediction } from "@/components/future-prediction"
import { EthicalFramework } from "@/components/ethical-framework"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Future & Ethics - LLM Explorer",
  description: "Explore the ethical implications and future possibilities of Large Language Models."
}

export default function FutureEthicsPage() {
  const ethicalConcerns = [
    {
      title: "Bias and Fairness",
      description: "AI models can perpetuate or amplify societal biases present in training data",
      examples: ["Gender bias in job recommendations", "Racial bias in loan approvals", "Cultural bias in content"],
      solutions: ["Diverse training data", "Bias testing", "Inclusive development teams"],
      severity: "High",
      color: "red"
    },
    {
      title: "Privacy and Data",
      description: "Models may inadvertently memorize and reveal sensitive personal information",
      examples: ["Personal data exposure", "Medical record leaks", "Financial information"],
      solutions: ["Differential privacy", "Data anonymization", "Consent frameworks"],
      severity: "High", 
      color: "orange"
    },
    {
      title: "Misinformation",
      description: "AI can generate convincing but false information at unprecedented scale",
      examples: ["Deepfake content", "False news articles", "Manipulated evidence"],
      solutions: ["Detection systems", "Source verification", "Media literacy"],
      severity: "Medium",
      color: "yellow"
    },
    {
      title: "Job Displacement",
      description: "Automation may eliminate certain types of work faster than new jobs are created",
      examples: ["Customer service", "Content writing", "Data analysis"],
      solutions: ["Reskilling programs", "Universal basic income", "Human-AI collaboration"],
      severity: "Medium",
      color: "blue"
    }
  ]

  const futurePredictions = [
    {
      timeframe: "2025-2027",
      prediction: "AI Assistants Go Mainstream",
      description: "Every smartphone and computer will have an intelligent AI assistant capable of complex reasoning and task execution",
      probability: 95,
      impact: "Revolutionary"
    },
    {
      timeframe: "2026-2028", 
      prediction: "Personalized Education for All",
      description: "AI tutors will provide individualized learning experiences adapted to each student's needs and pace",
      probability: 85,
      impact: "Transformative"
    },
    {
      timeframe: "2027-2030",
      prediction: "Scientific Discovery Acceleration",
      description: "AI will accelerate scientific research, leading to breakthroughs in medicine, climate, and technology",
      probability: 80,
      impact: "Revolutionary"
    },
    {
      timeframe: "2028-2032",
      prediction: "Human-Level AGI",
      description: "AI systems will match human performance across all cognitive domains",
      probability: 60,
      impact: "Revolutionary"
    }
  ]

  const guidelines = [
    {
      principle: "Transparency",
      description: "AI systems should be explainable and their decision-making processes should be understandable",
      implementation: ["Model interpretability", "Decision audits", "Clear documentation"]
    },
    {
      principle: "Accountability", 
      description: "Clear responsibility and liability frameworks for AI system outcomes",
      implementation: ["Legal frameworks", "Insurance models", "Audit trails"]
    },
    {
      principle: "Fairness",
      description: "AI systems should treat all users equitably and avoid discriminatory outcomes",
      implementation: ["Bias testing", "Diverse datasets", "Inclusive design"]
    },
    {
      principle: "Privacy",
      description: "Personal data should be protected and used only with informed consent",
      implementation: ["Data minimization", "Encryption", "User control"]
    }
  ]

  const benefits = [
    { icon: "🌍", title: "Global Access to Knowledge", description: "AI democratizes access to information and expertise" },
    { icon: "⚕️", title: "Healthcare Revolution", description: "Faster diagnosis, personalized treatment, drug discovery" },
    { icon: "🎓", title: "Educational Transformation", description: "Personalized learning for every student globally" },
    { icon: "🔬", title: "Scientific Acceleration", description: "AI-assisted research speeds up discovery" },
    { icon: "🌱", title: "Climate Solutions", description: "AI helps optimize energy use and find climate solutions" },
    { icon: "♿", title: "Accessibility Improvements", description: "AI makes technology accessible to people with disabilities" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHeader
        title="Future & Ethics of AI"
        description="Exploring the promises, challenges, and responsibilities of our AI-powered future"
        backgroundImage="https://cdn.abacus.ai/images/926cac3a-f84b-46b9-84a9-06acabaaa6ba.png"
      />
      
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* Benefits */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">The Promise of AI</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits?.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 text-center">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-700 text-sm">{benefit.description}</p>
              </div>
            )) ?? []}
          </div>
        </ContentSection>

        {/* Ethical Concerns */}
        <ContentSection className="bg-gray-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Ethical Challenges</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {ethicalConcerns?.map((concern, index) => (
              <EthicsCard key={index} {...concern} />
            )) ?? []}
          </div>
        </ContentSection>

        {/* Future Predictions */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Future Predictions</h2>
          <div className="space-y-8">
            {futurePredictions?.map((prediction, index) => (
              <FuturePrediction key={index} {...prediction} />
            )) ?? []}
          </div>
        </ContentSection>

        {/* Ethical Framework */}
        <ContentSection className="bg-slate-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Ethical AI Principles</h2>
          <EthicalFramework guidelines={guidelines} />
        </ContentSection>

        {/* Regulatory Landscape */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Global AI Governance</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-center space-y-4">
                <div className="text-3xl">🇪🇺</div>
                <h3 className="text-xl font-semibold text-blue-600">EU AI Act</h3>
                <p className="text-gray-700 text-sm">Comprehensive regulation classifying AI systems by risk level</p>
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-blue-800">Status: In effect 2024</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-center space-y-4">
                <div className="text-3xl">🇺🇸</div>
                <h3 className="text-xl font-semibold text-red-600">US Executive Order</h3>
                <p className="text-gray-700 text-sm">Federal guidelines for safe AI development and deployment</p>
                <div className="bg-red-50 rounded-lg p-3">
                  <p className="text-xs text-red-800">Status: Active since 2023</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-center space-y-4">
                <div className="text-3xl">🌏</div>
                <h3 className="text-xl font-semibold text-green-600">Global Partnership</h3>
                <p className="text-gray-700 text-sm">International cooperation on AI governance and standards</p>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-green-800">Status: Developing</p>
                </div>
              </div>
            </div>
          </div>
        </ContentSection>

        {/* Call to Action */}
        <ContentSection className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl p-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Shaping Our AI Future</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              The future of AI isn't predetermined. It will be shaped by the choices we make today - 
              as developers, users, policymakers, and citizens.
            </p>
            <div className="grid md:grid-cols-4 gap-8 mt-8">
              <div className="text-center space-y-4">
                <div className="text-4xl">🎓</div>
                <h3 className="text-xl font-semibold">Stay Informed</h3>
                <p className="text-gray-700">Learn about AI developments and their implications</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🤝</div>
                <h3 className="text-xl font-semibold">Get Involved</h3>
                <p className="text-gray-700">Participate in discussions about AI governance</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">⚖️</div>
                <h3 className="text-xl font-semibold">Demand Accountability</h3>
                <p className="text-gray-700">Support responsible AI development and deployment</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🌟</div>
                <h3 className="text-xl font-semibold">Use Wisely</h3>
                <p className="text-gray-700">Apply AI tools thoughtfully and ethically</p>
              </div>
            </div>
          </div>
        </ContentSection>
      </div>
    </div>
  )
}
