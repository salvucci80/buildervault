import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jackie UGC | Tech, Fashion & Beauty Creator",
  description:
    "Jackie creates UGC videos for tech, electronics, fashion and beauty brands: unboxings, demos, GRWMs and testimonials.",
};

const TIKTOK = "https://www.tiktok.com/@jackie69ugc";
const EMAIL = "jackie69ugc@gmail.com";

const niches = ["Tech", "Electronics", "Fashion", "Beauty"];

const services = [
  { icon: "📦", title: "Unboxings", text: "First impressions that feel real, not scripted." },
  { icon: "📱", title: "Product demos", text: "Show how it works in 30 seconds or less." },
  { icon: "💄", title: "GRWM & try-ons", text: "Fashion and beauty in a natural, everyday setting." },
  { icon: "⭐", title: "Testimonials", text: "Honest, relatable reviews that build trust." },
  { icon: "🎣", title: "Hooks & ad variations", text: "Multiple openers so you can test what converts." },
  { icon: "📸", title: "Product photos", text: "Lifestyle stills to go with your videos." },
];

// Add a clip: paste its TikTok link and a short title below, then commit.
// Example: { url: "https://www.tiktok.com/@jackie69ugc/video/123", title: "Wireless earbuds unboxing" },
const clips: { url: string; title: string }[] = [];

export default function UGCPage() {
  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(236,72,153,0.22),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(250,204,21,0.15),transparent_40%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <a href="/" className="text-sm text-gray-400 hover:text-white">← The Builder’s Vault</a>

        {/* HERO */}
        <section className="mt-10 grid md:grid-cols-[280px_1fr] gap-10 items-center">
          <img
            src="/ugc/jackie.jpg"
            alt="Jackie, UGC creator"
            className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-3xl border-2 border-pink-500 shadow-[0_0_45px_rgba(236,72,153,0.35)] mx-auto"
          />
          <div className="text-center md:text-left">
            <p className="text-pink-400 tracking-[0.35em] text-xs uppercase mb-4">UGC Creator</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Hi, I’m Jackie.</h1>
            <p className="text-gray-300 text-lg max-w-xl">
              I make scroll-stopping, authentic videos that help brands sell. Real people, real reactions, ready for TikTok, Reels and paid ads.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 justify-center md:justify-start">
              {niches.map((n) => (
                <span key={n} className="px-3 py-1 rounded-full border border-yellow-400/60 text-yellow-300 text-sm">
                  {n}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
              <a href={`mailto:${EMAIL}?subject=UGC%20collab`} className="bg-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-pink-400 transition">
                Work with me
              </a>
              <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="border border-yellow-400 text-yellow-300 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-400 hover:text-black transition">
                @jackie69ugc on TikTok
              </a>
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold mb-6">Portfolio</h2>
          {clips.length === 0 ? (
            <div className="bg-zinc-900/80 border border-dashed border-pink-500/40 rounded-2xl p-10 text-center">
              <p className="text-4xl mb-3">🎬</p>
              <p className="text-lg font-semibold">New portfolio, clips dropping this week</p>
              <p className="text-gray-400 mt-2">
                Watch the latest on{" "}
                <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="text-pink-400 underline">TikTok</a>{" "}
                or email for samples.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {clips.map((c) => (
                <a
                  key={c.url}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 hover:border-pink-500 transition block"
                >
                  <div className="aspect-[9/16] max-h-64 mx-auto rounded-xl bg-gradient-to-br from-pink-500/30 to-yellow-400/20 flex items-center justify-center text-5xl mb-4">
                    ▶
                  </div>
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-sm text-gray-400 mt-1">Watch on TikTok →</p>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* SERVICES */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold mb-6">What I create</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {services.map((s) => (
              <div key={s.title} className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
                <p className="text-3xl mb-3">{s.icon}</p>
                <h3 className="font-bold">{s.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="mt-20 text-center bg-gradient-to-r from-pink-500/20 to-yellow-400/10 border border-pink-500/30 rounded-3xl p-10">
          <h2 className="text-3xl font-bold">Let’s make your product the one they buy.</h2>
          <p className="text-gray-300 mt-3">Send your product, goals and timeline. I reply within 24 hours.</p>
          <a href={`mailto:${EMAIL}?subject=UGC%20collab`} className="inline-block mt-6 bg-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-pink-400 transition">
            {EMAIL}
          </a>
        </section>

        <footer className="mt-16 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Builder Vault ·{" "}
          <a href="/" className="hover:text-white">Home</a>
        </footer>
      </div>
    </main>
  );
}
