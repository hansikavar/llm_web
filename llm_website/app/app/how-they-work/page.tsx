
import { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContentSection } from "@/components/content-section"
import { ProcessStep } from "@/components/process-step"
import { TechnicalDiagram } from "@/components/technical-diagram"
import Image from "next/image"

export const metadata: Metadata = {
  title: "How LLMs Work - LLM Explorer", 
  description: "Understand the technical concepts behind Large Language Models in simple terms - from tokenization to text generation."
}

export default function HowTheyWorkPage() {
  const steps = [
    {
      step: 1,
      title: "Text Input",
      description: "You type a question or prompt",
      detail: "The model receives your input text and prepares to process it",
      icon: "💬"
    },
    {
      step: 2, 
      title: "Tokenization",
      description: "Text is broken into smaller pieces called tokens",
      detail: "Words are split into meaningful chunks the model can understand",
      icon: "🔤"
    },
    {
      step: 3,
      title: "Processing",
      description: "The transformer analyzes relationships between tokens",
      detail: "Attention mechanisms determine how words relate to each other",
      icon: "🧠"
    },
    {
      step: 4,
      title: "Generation",
      description: "The model predicts the most likely next words",
      detail: "Based on patterns learned during training, it generates responses",
      icon: "✨"
    }
  ]

  const concepts = [
    {
      title: "Attention Mechanism",
      description: "The model's way of focusing on relevant parts of the input when generating each word",
      example: "When writing 'The cat sat on the...', it pays attention to 'cat' to predict 'mat'"
    },
    {
      title: "Parameters",
      description: "Learned weights that encode knowledge about language patterns and facts",
      example: "175 billion numbers that determine GPT-3's responses"
    },
    {
      title: "Training Process",
      description: "Learning from massive text datasets by predicting missing words",
      example: "Given 'The weather is...', learn to predict 'sunny', 'rainy', etc."
    },
    {
      title: "Context Window",
      description: "The amount of previous text the model can remember and use",
      example: "GPT-4 can remember about 32,000 words of conversation history"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <PageHeader
        title="How Large Language Models Work"
        description="Understanding the technical magic behind AI that can read, write, and reason"
        backgroundImage="https://cdn.abacus.ai/images/55ce2739-5b20-4e91-9a08-ae990c3ebfea.png"
      />
      
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* Simple Process */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">The Process in 4 Steps</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps?.map((step) => (
              <ProcessStep key={step.step} {...step} />
            )) ?? []}
          </div>
        </ContentSection>

        {/* Technical Diagram */}
        <ContentSection className="bg-gray-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">The Transformer Architecture</h2>
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg max-w-4xl mx-auto">
            <Image 
              src="https://cdn.abacus.ai/images/55ce2739-5b20-4e91-9a08-ae990c3ebfea.png"
              alt="Simplified transformer architecture visualization"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-center text-gray-600 mt-6 max-w-3xl mx-auto">
            This simplified diagram shows how information flows through a transformer model. 
            Data enters at the bottom, gets processed through multiple attention layers, 
            and emerges as coherent text at the top.
          </p>
        </ContentSection>

        {/* Key Concepts */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Key Technical Concepts</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {concepts?.map((concept, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-purple-600 mb-4">{concept.title}</h3>
                <p className="text-gray-700 mb-4">{concept.description}</p>
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-sm text-purple-800"><strong>Example:</strong> {concept.example}</p>
                </div>
              </div>
            )) ?? []}
          </div>
        </ContentSection>

        {/* Training Analogy */}
        <ContentSection className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-3xl p-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Think of it Like Learning to Read</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="text-center space-y-4">
                <div className="text-4xl">👶</div>
                <h3 className="text-xl font-semibold">Childhood</h3>
                <p className="text-gray-700">A child reads thousands of books, learning grammar and vocabulary</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🎓</div>
                <h3 className="text-xl font-semibold">Education</h3>
                <p className="text-gray-700">Years of practice with different writing styles and topics</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">💡</div>
                <h3 className="text-xl font-semibold">Mastery</h3>
                <p className="text-gray-700">Can write fluently on any topic by combining learned patterns</p>
              </div>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mt-8">
              LLMs follow a similar process, but instead of reading for 20 years, they process 
              the equivalent of millions of books in a few months, learning the statistical 
              patterns of human language.
            </p>
          </div>
        </ContentSection>
      </div>
    </div>
  )
}
