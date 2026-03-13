const profile = {
  name: "Nidhi Sura",
  role: "Developer",
  location: "San Francisco Bay Area",
  bio: "I build thoughtful digital experiences with a focus on clarity, detail, and strong visual systems. This site is the start of a portfolio shaped around product thinking, clean interfaces, and ambitious technical work."
};

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060b14] px-6 py-8 text-[#d9e7ff] sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.24),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(124,58,237,0.18),_transparent_24%),radial-gradient(circle_at_bottom,_rgba(34,211,238,0.12),_transparent_20%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyan-300/40" />

      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full gap-8 rounded-[2rem] border border-cyan-300/15 bg-[#111c34]/70 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-['Silkscreen'] text-xs uppercase tracking-[0.28em] text-cyan-300">
                home / portfolio
              </p>
              <h1 className="mt-6 max-w-3xl font-['IBM_Plex_Sans'] text-5xl leading-[0.92] font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="mt-6 max-w-2xl font-['IBM_Plex_Sans'] text-base leading-8 text-slate-300 sm:text-lg">
                {profile.bio}
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-cyan-300/15 bg-slate-950/35 p-5">
                <p className="font-['Silkscreen'] text-[0.65rem] uppercase tracking-[0.26em] text-cyan-300/85">
                  role
                </p>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-lg font-medium text-slate-100">
                  {profile.role}
                </p>
              </div>
              <div className="rounded-2xl border border-cyan-300/15 bg-slate-950/35 p-5">
                <p className="font-['Silkscreen'] text-[0.65rem] uppercase tracking-[0.26em] text-cyan-300/85">
                  location
                </p>
                <p className="mt-3 font-['IBM_Plex_Sans'] text-lg font-medium text-slate-100">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-6 rounded-full bg-cyan-400/14 blur-3xl" />
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-[linear-gradient(180deg,_rgba(17,28,52,0.96),_rgba(6,11,20,0.98))] p-4">
              <div className="flex h-full flex-col rounded-[1.5rem] border border-cyan-300/15 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.16),_transparent_30%),linear-gradient(180deg,_rgba(10,18,34,0.85),_rgba(5,10,19,0.98))] p-4">
                <div className="flex items-center justify-between font-['Silkscreen'] text-[0.6rem] uppercase tracking-[0.22em] text-cyan-300/75">
                  <span>portrait</span>
                  <span>01</span>
                </div>
                <div className="mt-4 flex flex-1 overflow-hidden rounded-[1.2rem] border border-cyan-300/25 bg-slate-950/25">
                  <img
                    src="/profile.jpg"
                    alt="Portrait of Nidhi Sura"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 font-['IBM_Plex_Sans'] text-sm leading-6 text-slate-400">
                  Clean portrait frame with neon accents to keep the page sharp
                  without overpowering the photo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
