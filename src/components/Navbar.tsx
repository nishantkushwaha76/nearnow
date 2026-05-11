import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="font-syne font-extrabold text-2xl tracking-tight">
          <span className="text-orange-500">Near</span>
          <span className="text-slate-900">Now</span>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none">
          {['How it works', 'For Business', 'Features'].map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-900 text-sm font-medium transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors">
          Get Early Access
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 px-6 py-4 flex flex-col gap-4">
          {['How it works', 'For Business', 'Features'].map((link) => (
            <a key={link} href="#" className="text-slate-600 font-medium text-sm">
              {link}
            </a>
          ))}
          <button className="bg-orange-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full w-fit">
            Get Early Access
          </button>
        </div>
      )}
    </nav>
  )
}
