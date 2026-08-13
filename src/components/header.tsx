export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <span className="text-lg sm:text-xl font-bold">Jennilyn Daguil</span>
        <div className="flex items-center gap-3 sm:gap-6 text-sm sm:text-base">
          <a href="#about" className="text-gray-600 hover:text-indigo-600">About</a>
          <a href="#resume" className="text-gray-600 hover:text-indigo-600">Resume</a>
          <a href="#contact" className="text-gray-600 hover:text-indigo-600">Contact</a>
        </div>
      </nav>
    </header>
  );
}