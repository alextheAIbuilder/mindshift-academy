"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Do I need a technical background or coding experience?",
    a: "Absolutely not. MindShift Academy is designed for professionals from all backgrounds — product managers, marketers, finance professionals, educators, and career changers. We teach you the fundamentals and build from there. No computer science degree required.",
  },
  {
    q: "How much time do I need to commit each week?",
    a: "The Self-Paced track requires 5-8 hours per week to complete in 90 days. The Cohort track has set live sessions (2-3 hours/week) plus self-study. Many students fit this around full-time jobs — we've designed every module to be accessible for busy professionals.",
  },
  {
    q: "What's the difference between Self-Paced and Cohort?",
    a: "Self-Paced gives you lifetime access to all content to learn at your own schedule — perfect if you prefer flexibility. The Cohort is a structured 90-day program with live weekly sessions, 1:1 coaching calls, accountability groups, and dedicated job placement support. Cohort graduates get hired 3x faster on average.",
  },
  {
    q: "Is this worth it if I'm already in a tech role?",
    a: "Yes — especially so. Our fastest-growing segment is software engineers, data scientists, and product managers who want to stay ahead of the AI wave rather than be displaced by it. Many use MindShift to shift into AI leadership roles or launch AI-focused products.",
  },
  {
    q: "How does the 30-day guarantee work?",
    a: "Try the entire program for 30 days. Watch the lessons, complete the projects, join the community. If you don't think it's the best learning investment you've made, email support@mindshiftacademy.com with your purchase receipt and we'll refund you in full within 48 hours. No questions asked.",
  },
  {
    q: "Will I get a certificate I can add to LinkedIn?",
    a: "Yes! Upon completion you'll receive a verifiable MindShift Academy certificate that you can add directly to your LinkedIn profile. Our certificate is recognized by hiring managers at Google, Microsoft, Salesforce, and 200+ other tech companies.",
  },
  {
    q: "When does the next cohort start?",
    a: "The next cohort begins February 28, 2026. We cap cohorts at 40 students to ensure quality and 1:1 attention. At current enrollment rates, we expect to sell out within days. Self-Paced enrollment is always open.",
  },
  {
    q: "What AI tools will I learn to use?",
    a: "You'll get hands-on experience with GPT-4, Claude, Gemini, Midjourney, LangChain, Pinecone, Hugging Face, AutoGPT, and more. We also provide a curated toolkit of 50+ AI tools with tutorials — new tools are added monthly.",
  },
  {
    q: "Do you offer team or corporate discounts?",
    a: "Yes! For teams of 5 or more, we offer custom pricing, a dedicated Slack channel, progress dashboards, and quarterly strategy calls with Dr. Rivera. Email partnerships@mindshiftacademy.com for a custom quote.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50/60">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">
            FAQ
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold font-grotesk text-gray-900">
            Got Questions?
            <br />
            <span className="gradient-text">We&apos;ve Got Answers.</span>
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Still have questions? Email us at{" "}
            <a
              href="mailto:hello@mindshiftacademy.com"
              className="text-indigo-600 hover:underline font-medium"
            >
              hello@mindshiftacademy.com
            </a>
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:border-indigo-200 transition-colors duration-300"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left group"
              >
                <h3 className="font-semibold text-gray-900 font-grotesk text-base group-hover:text-indigo-700 transition-colors">
                  {faq.q}
                </h3>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors"
                >
                  <svg
                    className="w-3.5 h-3.5 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 md:px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
