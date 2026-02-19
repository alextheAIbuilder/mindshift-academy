"use client";

import { motion } from "framer-motion";

const companies = [
  {
    name: "Google",
    logo: (
      <svg viewBox="0 0 74 24" className="h-7 fill-current">
        <path d="M9.24 8.19c0-.52-.04-1.02-.13-1.5H4.7v2.84h2.55c-.11.6-.44 1.1-.95 1.44v1.2h1.53c.9-.83 1.41-2.05 1.41-3.48v.5z" fill="#4285F4"/>
        <path d="M4.7 13.2c1.28 0 2.36-.43 3.14-1.15L6.31 10.85c-.43.29-1 .46-1.61.46-1.24 0-2.3-.84-2.67-1.96H-.04v1.24C.73 12.24 2.6 13.2 4.7 13.2z" fill="#34A853"/>
        <path d="M2.03 9.35c-.1-.29-.15-.6-.15-.92s.05-.63.15-.92V6.27H.5A6.47 6.47 0 000 8.43c0 1.04.25 2.03.7 2.9l1.53-1.24.15-.24-.35-.5z" fill="#FBBC05"/>
        <path d="M4.7 3.95c.7 0 1.32.24 1.82.71l1.36-1.36C7.05 2.5 5.97 2 4.7 2 2.6 2 .73 2.96-.04 4.77l1.53 1.24c.37-1.12 1.43-1.96 2.67-1.96l.54-.1z" fill="#EA4335"/>
        <text x="12" y="17" fontSize="13" fontFamily="Arial" fontWeight="500" fill="#5f6368">Google</text>
      </svg>
    ),
  },
  {
    name: "Meta",
    logo: (
      <svg viewBox="0 0 60 24" className="h-7">
        <text x="0" y="18" fontSize="16" fontFamily="Arial" fontWeight="700" fill="#0081FB">Meta</text>
      </svg>
    ),
  },
  {
    name: "Amazon",
    logo: (
      <svg viewBox="0 0 80 24" className="h-7">
        <text x="0" y="18" fontSize="15" fontFamily="Arial" fontWeight="700" fill="#FF9900">amazon</text>
      </svg>
    ),
  },
  {
    name: "Microsoft",
    logo: (
      <svg viewBox="0 0 90 24" className="h-7">
        <text x="0" y="18" fontSize="14" fontFamily="Arial" fontWeight="400" fill="#737373">Microsoft</text>
      </svg>
    ),
  },
  {
    name: "Netflix",
    logo: (
      <svg viewBox="0 0 70 24" className="h-7">
        <text x="0" y="18" fontSize="15" fontFamily="Arial" fontWeight="700" fill="#E50914">NETFLIX</text>
      </svg>
    ),
  },
  {
    name: "Stripe",
    logo: (
      <svg viewBox="0 0 60 24" className="h-7">
        <text x="0" y="18" fontSize="16" fontFamily="Arial" fontWeight="700" fill="#635BFF">stripe</text>
      </svg>
    ),
  },
  {
    name: "Notion",
    logo: (
      <svg viewBox="0 0 65 24" className="h-7">
        <text x="0" y="18" fontSize="15" fontFamily="Arial" fontWeight="600" fill="#000000">Notion</text>
      </svg>
    ),
  },
  {
    name: "Salesforce",
    logo: (
      <svg viewBox="0 0 90 24" className="h-7">
        <text x="0" y="18" fontSize="14" fontFamily="Arial" fontWeight="600" fill="#00A1E0">Salesforce</text>
      </svg>
    ),
  },
];

export default function SocialProof() {
  const doubled = [...companies, ...companies];

  return (
    <section className="py-14 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm font-semibold text-gray-400 uppercase tracking-widest"
        >
          Our alumni now work at the world&apos;s top companies
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div
          className="flex gap-12 md:gap-16 items-center"
          style={{
            animation: "marquee 28s linear infinite",
            width: "max-content",
          }}
        >
          {doubled.map((company, i) => (
            <div
              key={i}
              className="flex-shrink-0 opacity-50 hover:opacity-80 transition-opacity duration-300 grayscale hover:grayscale-0"
            >
              {company.logo}
            </div>
          ))}
        </div>

        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none" />
      </div>

      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-8 flex flex-wrap justify-center items-center gap-6 px-4"
      >
        {[
          "🎓 No CS degree required",
          "⚡ 90-day structured program",
          "💼 Career support included",
          "🔒 30-day money-back guarantee",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-full px-4 py-2 text-sm text-gray-600 font-medium"
          >
            {item}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
