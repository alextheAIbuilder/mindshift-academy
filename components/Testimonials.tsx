"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "ML Engineer → Senior AI Lead",
    company: "Landed at OpenAI",
    salary: "+$92K salary increase",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    quote:
      "I was a mid-level data analyst with no ML experience. After 90 days with MindShift, I had a portfolio that impressed OpenAI's hiring team. The career coaching alone is worth 10x the price.",
    stars: 5,
    videoThumb: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=225&fit=crop",
  },
  {
    name: "Marcus Johnson",
    role: "Product Manager → AI Product Lead",
    company: "Now at Google",
    salary: "+$78K salary increase",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    quote:
      "The curriculum is unlike anything I've seen. Dr. Rivera doesn't just teach concepts — he shares real war stories from DeepMind. I shipped my first AI product in week 4. My manager was shocked.",
    stars: 5,
    videoThumb: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=225&fit=crop",
  },
  {
    name: "Priya Sharma",
    role: "Teacher → AI Curriculum Designer",
    company: "Founded AI EdTech startup",
    salary: "$1.2M in funding raised",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
    quote:
      "I was terrified of AI. Now I run an AI education startup and just raised $1.2M. The entrepreneurship module gave me the confidence to build something of my own. This program changes lives.",
    stars: 5,
    videoThumb: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=225&fit=crop",
  },
  {
    name: "James Park",
    role: "Finance Analyst → AI Strategy",
    company: "Consulting Fortune 500s",
    salary: "3x income in 6 months",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    quote:
      "The ROI on this course is insane. I made back the cost in the first consulting project I landed using my new AI skills. Three years of traditional MBA couldn't do what 90 days of MindShift did.",
    stars: 5,
    videoThumb: "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&h=225&fit=crop",
  },
  {
    name: "Elena Vasquez",
    role: "Nurse → Healthcare AI Specialist",
    company: "NHS Digital Innovation",
    salary: "+$55K salary increase",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    quote:
      "Career changers are always told they're behind. MindShift reframed my healthcare experience as an asset in AI. Now I lead AI implementation across 40 hospitals.",
    stars: 5,
    videoThumb: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=225&fit=crop",
  },
  {
    name: "David Okon",
    role: "Junior Dev → AI Startup CTO",
    company: "Building the future",
    salary: "Raised $500K pre-seed",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    quote:
      "Module 3 on building AI products is the most practical content I've ever consumed. I had my startup's MVP deployed before finishing the course. We closed our pre-seed round 2 months later.",
    stars: 5,
    videoThumb: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=225&fit=crop",
  },
];

export default function Testimonials() {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-gradient-to-b from-white to-indigo-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">
            Student Results
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold font-grotesk text-gray-900">
            Real People. Real Transformations.
            <br />
            <span className="gradient-text">Real Careers.</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Don&apos;t take our word for it. Hear directly from the 12,400+
            professionals who changed their careers with MindShift Academy.
          </p>
        </motion.div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-indigo-900/6 border border-indigo-100/80 hover:shadow-xl hover:shadow-indigo-900/10 transition-shadow duration-300 group"
            >
              {/* Video thumbnail */}
              <div
                className="relative aspect-video bg-gray-900 cursor-pointer overflow-hidden"
                onClick={() => setPlayingVideo(playingVideo === i ? null : i)}
              >
                <img
                  src={t.videoThumb}
                  alt={`${t.name} testimonial`}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg"
                  >
                    <svg className="w-6 h-6 text-indigo-600 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.div>
                </div>
                {/* Result badge */}
                <div className="absolute top-3 left-3">
                  <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    {t.salary}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.stars)].map((_, s) => (
                    <svg key={s} className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-indigo-100"
                  />
                  <div>
                    <p className="font-bold text-gray-900 text-sm font-grotesk">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                    <p className="text-xs font-semibold text-indigo-600">{t.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom aggregate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 md:p-10 text-center text-white shadow-2xl shadow-indigo-500/25"
        >
          <p className="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-2">
            The Numbers Speak
          </p>
          <p className="text-3xl md:text-4xl font-bold font-grotesk mb-1">
            94% of students land a higher-paying role within 6 months
          </p>
          <p className="text-indigo-200 text-base mt-2">
            Based on voluntary survey of 3,847 program completers (2023-2025)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
