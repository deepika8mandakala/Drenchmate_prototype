export default function Footer() {
  return (
    <footer className="py-8 bg-gray-900 text-drench-cream/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display font-semibold text-white">DRENCHMATE</span>
        <div className="flex gap-6 text-sm">
          <a href="#problem" className="hover:text-white transition-colors">Problem</a>
          <a href="#solution" className="hover:text-white transition-colors">Solution</a>
          <a href="#ai-engine" className="hover:text-white transition-colors">AI Engine</a>
          <a href="#demo" className="hover:text-white transition-colors">Demo</a>
          <a href="mailto:hello@drenchmate.com" className="hover:text-white transition-colors">Contact</a>
        </div>
        <p className="text-xs text-drench-cream/60">© {new Date().getFullYear()} DRENCHMATE. All rights reserved.</p>
      </div>
    </footer>
  );
}
