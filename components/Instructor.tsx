"use client";

import { motion } from "framer-motion";

const achievements = [
  { value: "12K+", label: "Students mentored" },
  { value: "8 yrs", label: "At Google DeepMind" },
  { value: "$2.4B", label: "AI products shipped" },
  { value: "NYT", label: "Featured in" },
];

const logos = ["Google", "DeepMind", "Stanford", "Forbes"];

export default function Instructor() {
  return (
    <section id="instructor" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">
            Your Instructor
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold font-grotesk text-gray-900">
            Learn from Someone Who&apos;s
            <br />
            <span className="gradient-text">Actually Done It</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-indigo-900/15">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&h=800&fit=crop&crop=faces"
                alt="Dr. Alex Rivera, Instructor"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="glass rounded-2xl p-4">
                  <p className="font-bold text-gray-900 font-grotesk text-lg">
                    Dr. Alex Rivera
                  </p>
                  <p className="text-indigo-600 text-sm font-medium">
                    Former AI Research Lead, Google DeepMind
                  </p>
                </div>
              </div>
            </div>

            {/* Floating as-seen-on */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-12 bg-white rounded-2xl p-4 shadow-xl border border-indigo-100"
            >
              <p className="text-xs font-semibold text-gray-500 mb-2">As seen on</p>
              <div className="flex gap-3 items-center">
                {["TED", "Forbes", "WSJ"].map((name) => (
                  <span key={name} className="text-xs font-bold text-gray-700 bg-gray-100 px-2 py-1 rounded-lg">
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold font-grotesk text-gray-900 mb-4">
                  Hi, I&apos;m Dr. Alex Rivera
                </h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  I spent 8 years at Google DeepMind leading AI research teams that built
                  products used by over 2 billion people. I&apos;ve hired and trained
                  hundreds of AI professionals — and I know exactly what separates the
                  people who get dream jobs from those who don&apos;t.
                </p>
              </div>

              <p className="text-gray-600 leading-relaxed text-base">
                In 2022, I left to do one thing: democratize AI education. Most courses
                teach you <em>about</em> AI. MindShift Academy teaches you to <strong className="text-gray-900">think and build with AI</strong> — the same way
                we did at Google.
              </p>

              <p className="text-gray-600 leading-relaxed text-base">
                My students have landed roles at OpenAI, Anthropic, Microsoft, and
                launched their own AI startups. This program is everything I wish I
                had when I was starting out.
              </p>

              {/* Achievements grid */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                {achievements.map((item) => (
                  <div
                    key={item.label}
                    className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl p-4 border border-indigo-100"
                  >
                    <p className="text-2xl font-bold text-gray-900 font-grotesk gradient-text">
                      {item.value}
                    </p>
                    <p className="text-sm text-gray-600 mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Credentials */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "🎓 PhD Computer Science, Stanford",
                  "🏆 Google AI Excellence Award",
                  "📚 Author: 'AI for Everyone'",
                  "🎤 TEDx Speaker",
                ].map((cred) => (
                  <span
                    key={cred}
                    className="text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-3 py-1.5"
                  >
                    {cred}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
