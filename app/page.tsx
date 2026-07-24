import Navbar from "../components/Navbar";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

      {/* Background Glow */}
      <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"></div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">

        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-blue-300">
          🚀 Build Your Startup with AI
        </span>

        <h1 className="mt-8 max-w-5xl text-center text-7xl font-extrabold leading-tight">
          Turn Ideas Into{" "}
          <span className="text-blue-500">
            Million Dollar
          </span>{" "}
          Startups
        </h1>

        <p className="mt-8 max-w-3xl text-center text-2xl text-gray-400">
          Describe your idea and let AI generate startup ideas,
          business model, competitors, MVP roadmap and pitch deck.
        </p>

        <div className="mt-12 w-full max-w-5xl rounded-3xl bg-white/10 p-8 backdrop-blur-xl">

          <input
            type="text"
            placeholder="Example: I like football and AI"
            className="w-full rounded-2xl border border-gray-700 bg-white px-6 py-5 text-xl text-black outline-none"
          />

          <button className="mt-8 w-full rounded-2xl bg-blue-600 py-5 text-xl font-semibold transition hover:bg-blue-700">
            ✨ Generate Startup
          </button>

        </div>

      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 pb-32">

        <h2 className="mb-14 text-center text-5xl font-bold">
          Powerful AI Features
        </h2>

        <div className="grid gap-8 md:grid-cols-3">

          <FeatureCard
            icon="⚡"
            title="AI Startup Ideas"
            desc="Generate unique startup ideas based on your interests."
          />

          <FeatureCard
            icon="📊"
            title="Business Model"
            desc="AI automatically creates a complete Business Model Canvas."
          />

          <FeatureCard
            icon="🚀"
            title="Pitch Deck"
            desc="Generate investor-ready startup pitch decks in seconds."
          />

        </div>

      </section>

    </main>
  );
}