import Link from "next/link";

const features = [
  {
    icon: "🤖",
    title: "AI-Powered Curriculum",
    description:
      "GPT-4o designs a complete, structured course — modules, resources, and quizzes — in seconds.",
  },
  {
    icon: "🎯",
    title: "Personalized to You",
    description:
      "Enter your experience level and goals. The AI tailors every module to where you actually are.",
  },
  {
    icon: "📚",
    title: "Real Resources",
    description:
      "Every module links to actual YouTube videos and articles — no AI-hallucinated dead links.",
  },
  {
    icon: "🏆",
    title: "Gamified Learning",
    description:
      "Earn XP, track progress, and test yourself with interactive quizzes after each module.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what to learn",
    description:
      "Enter a topic, your experience level, and any specific goals or constraints.",
  },
  {
    number: "02",
    title: "AI crafts your course",
    description:
      "GPT-4o generates a complete curriculum with modules, real resources, and quiz questions.",
  },
  {
    number: "03",
    title: "Learn, quiz, earn XP",
    description:
      "Work through modules at your own pace, test yourself, and watch your progress grow.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-28 md:py-40 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/60 via-zinc-950 to-amber-950/30 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-400/5 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-yellow-400/10 border border-yellow-400/25 rounded-full text-yellow-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            Powered by GPT-4o
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.05] tracking-tight">
            Learn Anything.
            <br />
            <span className="text-yellow-400">Powered by AI.</span>
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Generate a personalized course on any topic in seconds. Get
            structured modules, curated resources, and gamified quizzes —
            tailored to your level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-zinc-900 font-bold rounded-xl text-lg transition-colors shadow-lg shadow-yellow-400/20"
            >
              Start Learning for Free
            </Link>
            <Link
              href="/sign-in"
              className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl text-lg transition-colors border border-zinc-700"
            >
              Sign In →
            </Link>
          </div>
          <p className="mt-6 text-zinc-500 text-sm">
            No credit card required · Sign in with Google or GitHub
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything you need to learn faster
          </h2>
          <p className="text-zinc-400 text-lg">
            All the tools to go from curious to capable.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 bg-zinc-800/50 border border-zinc-700/50 rounded-2xl hover:border-yellow-400/30 hover:bg-zinc-800/80 transition-all duration-200"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">
                {f.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20 bg-zinc-900/40 border-y border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How it works
            </h2>
            <p className="text-zinc-400 text-lg">
              Your first course in under 30 seconds.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((step, idx) => (
              <div key={step.number} className="relative text-center">
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2.5rem)] right-[-calc(50%-2.5rem)] h-px bg-gradient-to-r from-zinc-600 to-zinc-700" />
                )}
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-400/20">
                  <span className="text-zinc-900 font-black text-xl">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-3 gap-8 text-center">
          {[
            { value: "10k+", label: "Courses Generated" },
            { value: "500+", label: "Topics Covered" },
            { value: "∞", label: "Things to Learn" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-black text-yellow-400 mb-2">
                {stat.value}
              </div>
              <div className="text-zinc-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto p-10 rounded-3xl bg-gradient-to-br from-purple-900/40 to-zinc-900 border border-zinc-700/50">
          <h2 className="text-4xl font-black text-white mb-4">
            Ready to start learning?
          </h2>
          <p className="text-zinc-400 mb-8 text-lg">
            Join learners who are building real skills with AI-powered courses.
          </p>
          <Link
            href="/register"
            className="inline-block px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-bold rounded-xl text-lg transition-all shadow-lg shadow-purple-500/25"
          >
            Create Your First Course — Free
          </Link>
        </div>
      </section>
    </div>
  );
}
