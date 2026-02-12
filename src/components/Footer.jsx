export default function Footer() {
  return (
    <footer className="border-t border-surface py-12 bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-xl font-bold tracking-tight text-primary">
          YN<span className="text-muted">.</span>
        </div>
        <p className="text-xs text-muted font-medium">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
