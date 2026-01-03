export default function Footer() {
  return (
    <footer className="border-t mt-10">
      <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        {/* Left */}
        <p>
          © {new Date().getFullYear()} Rick & Morty App
        </p>

        {/* Center */}
        <p className="text-center">
         React · TypeScript · GraphQL
        </p>

        {/* Right */}
        <div className="flex gap-4">
          <a
            href="https://rickandmortyapi.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-800 transition-colors"
          >
            API
          </a>
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-800 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
