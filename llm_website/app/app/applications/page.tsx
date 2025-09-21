
import { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContentSection } from "@/components/content-section"
import { ApplicationCard } from "@/components/application-card"
import { IndustryShowcase } from "@/components/industry-showcase"
import Image from "next/image"

export const metadata: Metadata = {
  title: "LLM Applications - LLM Explorer",
  description: "Discover real-world applications of Large Language Models across industries from healthcare to education."
}

export default function ApplicationsPage() {
  const applications = [
    {
      category: "Healthcare",
      title: "Medical Diagnosis Assistant",
      description: "AI helps doctors analyze symptoms, suggest diagnoses, and recommend treatments",
      companies: ["IBM Watson Health", "Google DeepMind", "Microsoft Healthcare Bot"],
      impact: "30% faster diagnosis",
      icon: "🏥",
      color: "red"
    },
    {
      category: "Education", 
      title: "Personalized Learning",
      description: "AI tutors provide customized lessons and instant feedback for students",
      companies: ["Khan Academy", "Duolingo", "Coursera"],
      impact: "40% better retention",
      icon: "🎓",
      color: "blue"
    },
    {
      category: "Customer Service",
      title: "Intelligent Chatbots",
      description: "24/7 support that understands context and resolves complex issues",
      companies: ["Zendesk", "Intercom", "LivePerson"],
      impact: "60% cost reduction",
      icon: "💬",
      color: "green"
    },
    {
      category: "Finance",
      title: "Risk Assessment",
      description: "Automated analysis of loan applications, market trends, and fraud detection", 
      companies: ["JPMorgan Chase", "Goldman Sachs", "PayPal"],
      impact: "80% faster processing",
      icon: "💰",
      color: "yellow"
    },
    {
      category: "Software Development",
      title: "Code Generation",
      description: "AI writes, reviews, and optimizes code in multiple programming languages",
      companies: ["GitHub Copilot", "Replit", "Tabnine"],
      impact: "50% faster development",
      icon: "💻",
      color: "purple"
    },
    {
      category: "Content Creation",
      title: "Writing & Marketing",
      description: "Automated content generation for blogs, ads, and social media campaigns",
      companies: ["Jasper", "Copy.ai", "Grammarly"],
      impact: "70% time savings",
      icon: "✍️",
      color: "pink"
    }
  ]

  const industries = [
    {
      name: "Healthcare",
      description: "From drug discovery to patient care",
      examples: ["Diagnosis assistance", "Drug research", "Medical imaging", "Patient monitoring"],
      growth: "45% annually",
      investment: "$15.1B in 2024"
    },
    {
      name: "Education",
      description: "Transforming how people learn and teach",
      examples: ["AI tutoring", "Content creation", "Assessment", "Language learning"],
      growth: "52% annually", 
      investment: "$8.5B in 2024"
    },
    {
      name: "Finance",
      description: "Revolutionizing financial services",
      examples: ["Trading algorithms", "Risk assessment", "Fraud detection", "Robo-advisors"],
      growth: "38% annually",
      investment: "$12.3B in 2024"
    },
    {
      name: "Retail",
      description: "Personalizing shopping experiences",
      examples: ["Recommendation engines", "Inventory management", "Customer service", "Price optimization"],
      growth: "41% annually",
      investment: "$6.8B in 2024"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <PageHeader
        title="Real-World Applications"
        description="Discover how Large Language Models are transforming industries and daily life"
        backgroundImage="https://cdn.abacus.ai/images/190b1323-fd4b-4bbb-95dc-cc04e51fb1cb.png"
      />
      
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* Applications Grid */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Key Application Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications?.map((app, index) => (
              <ApplicationCard key={index} {...app} />
            )) ?? []}
          </div>
        </ContentSection>

        {/* Industry Deep Dive */}
        <ContentSection className="bg-gray-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Industry Impact</h2>
          <IndustryShowcase industries={industries} />
        </ContentSection>

        {/* Success Stories */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Success Stories</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="text-4xl">🏥</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Mayo Clinic</h3>
                  <p className="text-gray-700 mb-4">
                    Uses AI to analyze patient data and assist with diagnoses. The system has helped reduce 
                    diagnostic errors by 23% and improved treatment recommendations.
                  </p>
                  <div className="bg-red-50 rounded-lg p-3">
                    <p className="text-sm text-red-800"><strong>Result:</strong> Faster, more accurate diagnoses for thousands of patients</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="text-4xl">🎓</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Khan Academy</h3>
                  <p className="text-gray-700 mb-4">
                    Launched Khanmigo, an AI tutor that provides personalized learning experiences. 
                    Students show 40% better engagement and improved learning outcomes.
                  </p>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-sm text-blue-800"><strong>Result:</strong> Millions of students getting personalized education</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="text-4xl">💰</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">JPMorgan Chase</h3>
                  <p className="text-gray-700 mb-4">
                    Deployed AI for contract analysis and risk assessment. The system processes 
                    12,000 commercial credit agreements in seconds instead of 360,000 hours.
                  </p>
                  <div className="bg-yellow-50 rounded-lg p-3">
                    <p className="text-sm text-yellow-800"><strong>Result:</strong> 99% time reduction in contract analysis</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="text-4xl">💻</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">GitHub</h3>
                  <p className="text-gray-700 mb-4">
                    GitHub Copilot helps millions of developers write code faster. Users report 
                    55% faster completion of coding tasks and increased productivity.
                  </p>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <p className="text-sm text-purple-800"><strong>Result:</strong> 4M+ developers using AI-assisted coding</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ContentSection>

        {/* Future Applications */}
        <ContentSection className="bg-gradient-to-r from-orange-100 to-red-100 rounded-3xl p-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Emerging Applications</h2>
            <div className="grid md:grid-cols-4 gap-8 mt-8">
              <div className="text-center space-y-4">
                <div className="text-4xl">🧬</div>
                <h3 className="text-xl font-semibold">Drug Discovery</h3>
                <p className="text-gray-700">AI accelerating the development of new medicines</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🌍</div>
                <h3 className="text-xl font-semibold">Climate Science</h3>
                <p className="text-gray-700">Modeling climate change and environmental solutions</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🚗</div>
                <h3 className="text-xl font-semibold">Autonomous Vehicles</h3>
                <p className="text-gray-700">Understanding traffic patterns and navigation</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🌾</div>
                <h3 className="text-xl font-semibold">Agriculture</h3>
                <p className="text-gray-700">Optimizing crop yields and sustainable farming</p>
              </div>
            </div>
          </div>
        </ContentSection>
      </div>
    </div>
  )
}
