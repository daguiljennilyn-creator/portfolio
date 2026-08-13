export function Footer() {
  return (
    <footer className="border-t border-gray-200 py-8 mt-16">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <span>&copy; {new Date().getFullYear()} Daguil,Jennilyn G.. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-indigo-600">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-indigo-600">
            LinkedIn
          </a>
          <a href="daguiljennilyn@gmail.com" className="hover:text-indigo-600">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}