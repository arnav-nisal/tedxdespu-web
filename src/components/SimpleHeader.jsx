import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function SimpleHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050505]/85 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 min-h-[60px]">
        <Link
          to="/"
          className="inline-flex items-center font-black tracking-tight text-2xl sm:text-3xl select-none focus:outline-none"
          aria-label="TEDxDESPU Home"
        >
          <span className="text-[#E62B1E] tedx-glow">TEDx</span>
          <span className="text-white tracking-tight ml-0.5 despu-glow">DESPU</span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-gray-300 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </header>
  );
}
