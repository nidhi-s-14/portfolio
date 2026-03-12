function App() {
  return (
    <main className="min-h-screen px-6 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <section className="w-full rounded-[2rem] border border-stone-700/10 bg-white/75 p-8 shadow-[0_24px_60px_rgba(77,49,24,0.12)] backdrop-blur-sm sm:p-12 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-stone-600">
              nidhi&apos;s portfolio
            </p>
            <h1 className="max-w-3xl text-5xl leading-none font-semibold tracking-tight text-stone-900 sm:text-6xl lg:text-7xl">
              One page now. Strong foundation for a full portfolio later.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-stone-700 sm:text-lg">
              This React and TypeScript app is now wired for Tailwind so the
              project can scale into multiple pages, reusable sections, and
              component variants without a CSS rewrite later.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["React", "TypeScript", "Vite", "Tailwind CSS"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-stone-700/10 bg-stone-50 px-4 py-2 text-sm text-stone-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-[1.75rem] bg-stone-900 px-6 py-8 text-stone-100 lg:mt-0">
            <p className="text-sm uppercase tracking-[0.24em] text-stone-400">
              next build targets
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-stone-300 sm:text-base">
              <li className="border-b border-white/10 pb-4">
                About page with a sharper personal introduction and visual
                identity.
              </li>
              <li className="border-b border-white/10 pb-4">
                Projects section with reusable card variants and tags.
              </li>
              <li>
                Contact and social links wired into a shared layout shell.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
