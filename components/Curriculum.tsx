"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const modules = [
  {
    number: "01",
    title: "AI Foundations & Mindset",
    duration: "2 weeks • 8 lessons",
    description:
      "Build the mental models and technical vocabulary you need to thrive in AI. Understand how neural networks, LLMs, and AI systems actually work — without a PhD.",
    lessons: [
      "How AI & Machine Learning Really Work",
      "The AI Landscape in 2026",
      "Setting Up Your AI Development Environment",
      "Prompt Engineering Fundamentals",
      "AI Tools Every Professional Needs",
    ],
    color: "from-indigo-500 to-violet-500",
    badge: "Foundation",
  },
  {
    number: "02",
    title: "Prompt Engineering & LLM Mastery",
    duration: "2 weeks • 10 lessons",
    description:
      "Master advanced prompting techniques, chain-of-thought reasoning, and system prompt design. Build production-ready AI pipelines using GPT-4, Claude, and Gemini.",
    lessons: [
      "Advanced Prompting Techniques",
      "Chain-of-Thought & Few-Shot Learning",
      "Building AI Pipelines with APIs",
      "Cost Optimization & Scaling",
      "Evaluation & Quality Control",
    ],
    color: "from-violet-500 to-purple-600",
    badge: "Core Skill",
  },
  {
    number: "03",
    title: "Building AI-Powered Products",
    duration: "3 weeks • 12 lessons",
    description:
      "Go from idea to deployed product. Build real AI applications using RAG, embeddings, vector databases, and modern AI frameworks — with zero prior coding experience needed.",
    lessons: [
      "RAG (Retrieval Augmented Generation) Deep Dive",
      "Vector Databases: Pinecone & Weaviate",
      "Building AI Chatbots & Assistants",
      "Image & Vision AI Integration",
      "Deploying AI Apps to Production",
      "Fine-tuning Models for Your Use Case",
    ],
    color: "from-orange-500 to-amber-500",
    badge: "Hands-On",
  },
  {
    number: "04",
    title: "AI for Business Strategy",
    duration: "2 weeks • 9 lessons",
    description:
      "Learn to identify AI opportunities in any organization, build business cases, lead AI initiatives, and measure ROI. Become the AI champion your company needs.",
    lessons: [
      "AI Opportunity Assessment Framework",
      "Building the Business Case for AI",
      "Leading AI Transformation Projects",
      "AI Ethics & Responsible Deployment",
      "Measuring AI ROI & KPIs",
    ],
    color: "from-teal-500 to-emerald-500",
    badge: "Leadership",
  },
  {
    number: "05",
    title: "Career Acceleration & Job Search",
    duration: "1 week • 6 lessons",
    description:
      "Land your dream AI role. Craft your AI portfolio, ace technical interviews, negotiate top-tier compensation, and build the professional network that opens doors.",
    lessons: [
      "Building Your AI Portfolio",
      "LinkedIn Optimization for AI Roles",
      "Technical Interview Mastery",
      "Salary Negotiation for AI Professionals",
      "Networking in the AI Community",
    ],
    color: "from-pink-500 to-rose-500",
    badge: "Career",
  },
];

export default function Curriculum() {
  const [openModule, setOpenModule] = useState<number | null>(0);

  return (
    <section id="curriculum" className="py-20 md:py-28 bg-gray-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">
            What You&apos;ll Learn
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold font-grotesk text-gray-900">
            A Complete AI Curriculum
            <br />
            <span className="gradient-text">Built for Real Careers</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            5 intensive modules. 45+ video lessons. Hands-on projects. Everything
            you need to go from AI-curious to AI-expert.
          </p>

          {/* Quick stats */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-4">
            {[
              { icon: "🎬", text: "45+ Video Lessons" },
              { icon: "🛠️", text: "12 Hands-on Projects" },
              { icon: "📁", text: "Templates & Resources" },
              { icon: "🔴", text: "Live Q&A Sessions" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700"
              >
                <span>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {modules.map((mod, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <button
                onClick={() => setOpenModule(openModule === i ? null : i)}
                className="w-full flex items-center gap-4 p-5 md:p-6 text-left group"
              >
                {/* Number */}
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
                >
                  <span className="text-white font-bold text-sm font-grotesk">
                    {mod.number}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-gray-900 font-grotesk text-base md:text-lg">
                      {mod.title}
                    </h3>
                    <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                      {mod.badge}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">{mod.duration}</p>
                </div>

                {/* Chevron */}
                <motion.div
                  animate={{ rotate: openModule === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openModule === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 md:px-6 pb-6 pt-2 border-t border-gray-100">
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {mod.description}
                      </p>
                      <ul className="space-y-2.5">
                        {mod.lessons.map((lesson, j) => (
                          <li key={j} className="flex items-center gap-3 text-sm text-gray-700">
                            <div className="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center flex-shrink-0">
                              <svg
                                className="w-3.5 h-3.5 text-indigo-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                            </div>
                            {lesson}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 text-center"
        >
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            Get Full Curriculum Access →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
