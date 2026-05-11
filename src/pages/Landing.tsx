import Navbar from '../components/Navbar'

const searchResults = [
  { emoji: '🎂', name: "Sunita's Home Bakery", area: 'Kothrud', detail: 'Custom cakes • Min ₹500', time: 'Open till 10pm', dist: '0.8km', bg: '#FFF7ED' },
  { emoji: '🎂', name: 'Priya Cakes & Sweets', area: 'Karve Nagar', detail: 'Same day delivery', time: 'Open till 11pm', dist: '1.4km', bg: '#FEF3C7' },
  { emoji: '🎂', name: "Raj's Bakehouse", area: 'Warje', detail: 'Pure veg cakes', time: 'Open now', dist: '2.1km', bg: '#FCE7F3' },
]

const problems = {
  biz: [
    'No online presence at all',
    "Can't afford SEO or Google Ads",
    'Lose customers to big brands daily',
    'Only word-of-mouth — unpredictable',
    'Technical knowledge nahi hai listing ke liye',
  ],
  cust: [
    'Google shows only paid/big listings',
    "No way to know if shop is open NOW",
    'Real-time availability ka koi system nahi',
    'Best local options remain undiscovered',
    'Forced to choose expensive branded options',
  ],
}

const features = [
  { emoji: '🎤', title: 'Voice Onboarding', desc: 'Illiterate? No problem. Send a voice note in Hindi — your profile is ready in 5 minutes.', bg: '#FFF7ED' },
  { emoji: '🧠', title: 'Intent-Based Search', desc: 'Not keyword search. AI understands what you actually need — time, place, and context.', bg: '#F0FDF4' },
  { emoji: '⏱️', title: 'Real-Time Availability', desc: 'Only see businesses that are open RIGHT NOW. No more calling closed shops.', bg: '#FFF1F2' },
  { emoji: '📍', title: 'Hyperlocal Filters', desc: '1km, 2km, 5km — find people in your exact locality, not across the city.', bg: '#EFF6FF' },
  { emoji: '⭐', title: 'Micro Reviews', desc: '"Delivered at 11pm ✅" "Pure veg ✅" — specific trust signals, not generic stars.', bg: '#FEFCE8' },
  { emoji: '📲', title: 'Direct WhatsApp Connect', desc: 'No middleman. No commission. Direct contact with the service provider.', bg: '#FDF4FF' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse-dot" />
              Launching in Pune 🇮🇳
            </div>

            <h1 className="font-syne font-extrabold text-5xl leading-tight tracking-tight text-slate-900 mb-5">
              Find <span className="text-orange-500">local services</span> that actually exist near you
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              NearNow connects you to real people in your locality — home bakers, repair experts, tutors & more — who are open right now. No middlemen. Just instant local discovery.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-colors">
                🔍 Find Services Near Me
              </button>
              <button className="border-2 border-slate-200 hover:border-slate-300 text-slate-900 font-semibold px-7 py-3.5 rounded-full text-sm transition-colors">
                List Your Business Free →
              </button>
            </div>
          </div>

          {/* Right — Search Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl shadow-slate-100">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">What do you need?</p>

            {/* Fake search box */}
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mb-3">
              <span className="text-orange-500">🔍</span>
              <span className="text-sm text-slate-700 flex-1">custom cake delivery tonight Kothrud</span>
            </div>

            <p className="text-xs text-slate-400 mb-3">3 results near you • all open now</p>

            {/* Results */}
            {searchResults.map((r) => (
              <div key={r.name} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-orange-200 transition-colors mb-2 cursor-pointer">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: r.bg }}>
                  {r.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-slate-900">{r.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {r.area} • {r.detail}
                    <span className="ml-2 bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">{r.time}</span>
                    <span className="ml-1 bg-slate-100 text-slate-500 text-xs font-semibold px-2 py-0.5 rounded-full">{r.dist}</span>
                  </p>
                </div>
              </div>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[['500+', 'Businesses'], ['12k+', 'Customers'], ['4.8★', 'Avg Rating']].map(([num, label]) => (
                <div key={label} className="bg-slate-50 rounded-xl py-3 text-center">
                  <p className="font-syne font-extrabold text-xl text-orange-500">{num}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORY BAR ── */}
      <div className="bg-slate-50 border-y border-slate-100 py-5 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Serving businesses across Pune</p>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400 font-semibold">
          {['🏠 Home Services', '🔧 Repairs', '🎂 Bakers', '📚 Tutors', '✂️ Salon', '🖨️ Printing'].map((cat) => (
            <span key={cat}>{cat}</span>
          ))}
        </div>
      </div>

      {/* ── PROBLEM ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-3">The Problem</p>
        <h2 className="font-syne font-extrabold text-4xl text-slate-900 tracking-tight mb-3">Two sides of the same broken system</h2>
        <p className="text-slate-500 mb-10">Google Maps only shows what's paid for. Real local talent stays invisible. Until now.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Business */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-7">
            <h3 className="font-syne font-bold text-lg text-slate-900 mb-5">😤 For Local Businesses</h3>
            <ul className="flex flex-col gap-3">
              {problems.biz.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>{p}
                </li>
              ))}
            </ul>
          </div>
          {/* Customer */}
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-7">
            <h3 className="font-syne font-bold text-lg text-slate-900 mb-5">😤 For Customers</h3>
            <ul className="flex flex-col gap-3">
              {problems.cust.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="text-red-400 font-bold mt-0.5">✕</span>{p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-3">How It Works</p>
        <h2 className="font-syne font-extrabold text-4xl text-slate-900 tracking-tight mb-10">Simple for everyone. Powerful for all.</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Business side */}
          <div className="bg-slate-900 rounded-2xl p-8">
            <h3 className="font-syne font-bold text-lg text-white mb-6">🏪 For Business Owners</h3>
            <div className="flex flex-col gap-5">
              {[
                'WhatsApp pe voice note bhejo — apna naam, location, aur kya karte ho',
                'Humara AI automatically tera poora profile bana deta hai',
                '5 minute mein live — customers dhundhna shuru kar dete hain tujhe',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Customer side */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
            <h3 className="font-syne font-bold text-lg text-slate-900 mb-6">🔍 For Customers</h3>
            <div className="flex flex-col gap-5">
              {[
                'Jo chahiye woh natural language mein likh — Hindi, Hinglish, English sab chalega',
                'AI tera intent samajhta hai — time, location, service sab filter automatically',
                'Seedha WhatsApp ya call karo — no middleman, no commission',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-3">Features</p>
        <h2 className="font-syne font-extrabold text-4xl text-slate-900 tracking-tight mb-10">Built for real India. Not just metros.</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="border border-slate-100 rounded-2xl p-6 hover:border-orange-200 transition-colors">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl mb-4" style={{ background: f.bg }}>
                {f.emoji}
              </div>
              <h4 className="font-syne font-bold text-base text-slate-900 mb-2">{f.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-slate-900 rounded-3xl px-10 py-16 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-4">Start Today</p>
          <h2 className="font-syne font-extrabold text-4xl text-white tracking-tight mb-4">
            Apni locality ka best talent — abhi dhundho
          </h2>
          <p className="text-slate-400 text-base mb-8">
            Join thousands of businesses and customers already on NearNow in Pune.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-sm transition-colors">
              🔍 Find Services Near Me
            </button>
            <button className="border border-slate-600 hover:border-slate-400 text-white font-semibold px-8 py-4 rounded-full text-sm transition-colors">
              List Your Business Free →
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        <span className="font-syne font-bold text-slate-900">NearNow</span> — Made with ❤️ in Pune, India · © 2025
      </footer>
    </div>
  )
}
