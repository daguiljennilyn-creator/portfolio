import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LikeButton } from "../features/like-button";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <span className="text-lg sm:text-xl font-bold">Jennilyn Daguil</span>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-6">
          <a href="#about" className="text-gray-600 hover:text-indigo-600">About</a>
          <a href="#resume" className="text-gray-600 hover:text-indigo-600">Resume</a>
          <a href="#contact" className="text-gray-600 hover:text-indigo-600">Contact</a>
          <LikeButton />
        </div>

        {/* Mobile: like button + menu icon */}
        <div className="flex items-center gap-3 sm:hidden">
          <LikeButton />
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="text-gray-600"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden flex flex-col gap-4 px-4 pb-4 border-t border-gray-200 pt-4">
          <a href="#about" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-indigo-600">About</a>
          <a href="#resume" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-indigo-600">Resume</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-indigo-600">Contact</a>
        </div>
      )}
    </header>
  );
}