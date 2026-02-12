export default function Footer() {
  return (
    <footer className="border-t border-gray-800/50 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()}{" "}
          <span className="gradient-text font-semibold">YourName</span>. All
          rights reserved.
        </p>
        <p className="text-xs text-gray-600">
          Built with{" "}
          <span className="text-neon-cyan">React</span>,{" "}
          <span className="text-neon-magenta">Tailwind CSS</span> &{" "}
          <span className="text-neon-purple">Framer Motion</span>
        </p>
      </div>
    </footer>
  );
}
