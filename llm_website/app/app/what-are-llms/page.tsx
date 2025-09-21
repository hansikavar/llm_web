
import { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ContentSection } from "@/components/content-section"
import { DefinitionCard } from "@/components/definition-card"
import { TimelineSection } from "@/components/timeline-section"
import Image from "next/image"

export const metadata: Metadata = {
  title: "What are LLMs? - LLM Explorer",
  description: "Learn the fundamentals of Large Language Models - what they are, their key characteristics, and how they've evolved."
}

export default function WhatAreLLMsPage() {
  const definitions = [
    {
      term: "Large Language Models",
      definition: "AI systems trained on vast amounts of text data to understand and generate human-like language",
      icon: "🧠"
    },
    {
      term: "Parameters", 
      definition: "The learned weights that determine how the model processes and generates text",
      icon: "⚙️"
    },
    {
      term: "Training Data",
      definition: "Massive datasets of text from books, websites, and documents used to teach the model",
      icon: "📚"
    },
    {
      term: "Tokens",
      definition: "Individual pieces of text (words, parts of words, or characters) that the model processes",
      icon: "🔤"
    }
  ]

  const timeline = [
    { year: "1990s", event: "Early neural networks for language processing", description: "First attempts at using neural networks for natural language tasks" },
    { year: "2017", event: "Transformer architecture introduced", description: "Revolutionary 'Attention is All You Need' paper changes everything" },
    { year: "2018", event: "BERT and GPT-1 released", description: "Bidirectional training and generative pre-training emerge" },
    { year: "2019", event: "GPT-2 shows impressive capabilities", description: "1.5B parameters demonstrate coherent long-form text generation" },
    { year: "2020", event: "GPT-3 breakthrough moment", description: "175B parameters achieve human-like conversation and reasoning" },
    { year: "2022", event: "ChatGPT goes mainstream", description: "User-friendly interface brings LLMs to millions of people" },
    { year: "2023", event: "GPT-4 and multimodal models", description: "Vision capabilities and improved reasoning emerge" },
    { year: "2024-2025", event: "Open source revolution", description: "High-quality models become widely accessible to everyone" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <PageHeader
        title="What are Large Language Models?"
        description="Understanding the fundamentals of AI systems that can read, write, and reason with human language"
        backgroundImage="https://cdn.abacus.ai/images/32ed2700-8b4f-482a-9f97-9fe7c32ae748.png"
      />
      
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
        {/* Introduction */}
        <ContentSection>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">The Simple Explanation</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Think of a Large Language Model as an incredibly sophisticated autocomplete system. 
                Just like your phone predicts what you'll type next, LLMs predict the most likely 
                words to follow in a conversation - but they do this so well that the results feel 
                genuinely intelligent and helpful.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                These AI systems have "read" vast portions of the internet, books, and documents, 
                learning patterns in how humans use language. This enables them to answer questions, 
                write essays, solve problems, and engage in natural conversations.
              </p>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
              <Image 
                src="https://cdn.abacus.ai/images/32ed2700-8b4f-482a-9f97-9fe7c32ae748.png"
                alt="Abstract representation of language processing"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </ContentSection>

        {/* Key Concepts */}
        <ContentSection className="bg-gray-50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Key Concepts to Understand</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {definitions?.map((def, index) => (
              <DefinitionCard key={index} {...def} />
            )) ?? []}
          </div>
        </ContentSection>

        {/* Evolution Timeline */}
        <ContentSection>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How We Got Here</h2>
          <TimelineSection events={timeline} />
        </ContentSection>

        {/* Why This Matters */}
        <ContentSection className="bg-blue-50 rounded-3xl p-8">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Why This Matters</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="text-center space-y-4">
                <div className="text-4xl">🌍</div>
                <h3 className="text-xl font-semibold">Universal Access</h3>
                <p className="text-gray-700">AI assistance available to anyone with internet access</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🚀</div>
                <h3 className="text-xl font-semibold">Productivity Boost</h3>
                <p className="text-gray-700">Automating tasks that once required human expertise</p>
              </div>
              <div className="text-center space-y-4">
                <div className="text-4xl">🎓</div>
                <h3 className="text-xl font-semibold">Learning Revolution</h3>
                <p className="text-gray-700">Personalized tutoring and education for everyone</p>
              </div>
            </div>
          </div>
        </ContentSection>
      </div>
    </div>
  )
}
