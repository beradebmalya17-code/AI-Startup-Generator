export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl">
            🚀
          </div>

          <h1 className="text-2xl font-bold tracking-wide text-white">
            AI Startup Generator
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden items-center gap-8 text-lg text-gray-300 md:flex">
          <a
            href="#"
            className="transition duration-300 hover:text-blue-400"
          >
            Home
          </a>

          <a
            href="#"
            className="transition duration-300 hover:text-blue-400"
          >
            Features
          </a>

          <a
            href="#"
            className="transition duration-300 hover:text-blue-400"
          >
            Pricing
          </a>

          <a
            href="#"
            className="transition duration-300 hover:text-blue-400"
          >
            About
          </a>

          <button className="rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white transition duration-300 hover:bg-blue-700 hover:scale-105">
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
}