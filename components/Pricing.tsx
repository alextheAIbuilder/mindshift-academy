"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const tiers = [
  {
    name: "Self-Paced",
    tagline: "Learn on your schedule",
    originalPrice: "$1,497",
    price: "$697",
    period: "one-time",
    highlight: false,
    badge: null,
    description:
      "Everything you need to master AI — on your own timeline. Lifetime access, zero pressure.",
    features: [
      { text: "All 5 core modules (45+ lessons)", included: true },
      { text: "12 hands-on project templates", included: true },
      { text: "Private student community", included: true },
      { text: "Certificate of completion", included: true },
      { text: "Lifetime access + future updates", included: true },
      { text: "AI tools toolkit ($300 value)", included: true },
      { text: "Live weekly Q&A sessions", included: false },
      { text: "1:1 career coaching calls", included: false },
      { text: "Job placement support", included: false },
      { text: "Resume & LinkedIn review", included: false },
    ],
    cta: "Enroll in Self-Paced",
    ctaStyle: "border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white",
  },
  {
    name: "Cohort",
    tagline: "Live learning. Real accountability.",
    originalPrice: "$3,997",
    price: "$1,997",
    period: "one-time",
    highlight: true,
    badge: "Most Popular",
    description:
      "Join a cohort of ambitious professionals. Live sessions, 1:1 coaching, and career support until you land your dream role.",
    features: [
      { text: "All 5 core modules (45+ lessons)", included: true },
      { text: "12 hands-on project templates", included: true },
      { text: "Private student community", included: true },
      { text: "Certificate of completion", included: true },
      { text: "Lifetime access + future updates", included: true },
      { text: "AI tools toolkit ($300 value)", included: true },
      { text: "Live weekly Q&A sessions", included: true },
      { text: "3x 1:1 career coaching calls", included: true },
      { text: "Job placement support", included: true },
      { text: "Resume & LinkedIn review", included: true },
    ],
    cta: "Join the Next Cohort →",
    ctaStyle: "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50",
  },
];

export default function Pricing() {
  const [billingAnnual, setBillingAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold font-grotesk text-gray-900">
            Invest in Your Future.
            <br />
            <span className="gradient-text">Pay Once. Learn Forever.</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            No subscriptions. No recurring fees. Pay once and own your learning
            journey — with a 30-day money-back guarantee.
          </p>

          {/* Urgency */}
          <div className="mt-6 inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-5 py-2.5">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-orange-700 font-semibold text-sm">
              🔥 Founding member pricing ends in 3 days — Save up to $2,000
            </span>
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative rounded-3xl p-8 border ${
                tier.highlight
                  ? "border-indigo-300 bg-gradient-to-b from-indigo-50/80 to-violet-50/40 shadow-2xl shadow-indigo-500/15 ring-2 ring-indigo-500/20"
                  : "border-gray-200 bg-white shadow-lg"
              }`}
            >
              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold px-5 py-1.5 rounded-full shadow-lg shadow-orange-500/25">
                    ✦ {tier.badge}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 font-grotesk">{tier.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{tier.tagline}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-gray-900 font-grotesk">
                    {tier.price}
                  </span>
                  <span className="text-gray-500 text-sm">{tier.period}</span>
                </div>
                <p className="text-sm text-gray-400 mt-1 line-through">{tier.originalPrice}</p>
                <p className="text-sm text-green-600 font-semibold mt-0.5">
                  You save{" "}
                  {tier.price === "$697" ? "$800" : "$2,000"}!
                </p>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {tier.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    {feature.included ? (
                      <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                    )}
                    <span className={feature.included ? "text-gray-800" : "text-gray-400"}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#"
                className={`block w-full text-center font-bold py-4 px-8 rounded-2xl text-base transition-all duration-300 hover:-translate-y-0.5 ${tier.ctaStyle}`}
              >
                {tier.cta}
              </a>

              {tier.highlight && (
                <p className="text-center text-xs text-gray-500 mt-3">
                  🔒 Next cohort starts Feb 28 · Only 23 spots left
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 border-4 border-green-300 flex items-center justify-center flex-shrink-0">
            <span className="text-3xl">🛡️</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 font-grotesk text-xl">
              30-Day Money-Back Guarantee
            </h4>
            <p className="text-gray-600 text-sm mt-1 max-w-lg">
              Try MindShift Academy risk-free for 30 days. If you don&apos;t feel it&apos;s
              the best investment you&apos;ve ever made, email us and we&apos;ll refund
              every penny. No questions, no hoops, no BS.
            </p>
          </div>
        </motion.div>

        {/* Payment security */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
          {["🔐 256-bit SSL Encrypted", "💳 All cards accepted", "📧 Instant access", "🌍 Available worldwide"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
