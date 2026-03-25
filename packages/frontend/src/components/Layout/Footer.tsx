import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">D</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                DAILY
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              The official directory for verified DAILY cryptocurrency agents worldwide. Find trusted professionals near you.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Directory</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/directory" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Browse Agents
                </Link>
              </li>
              <li>
                <Link href="/directory?type=company" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Corporate Agents
                </Link>
              </li>
              <li>
                <Link href="/map" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Interactive Map
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Agents</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/register" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Get Listed
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Agent Portal
                </Link>
              </li>
              <li>
                <Link href="/resources/guidelines" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Listing Guidelines
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Legal & CMS</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} DAILY Crypto. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Social SVGs could go here */}
          </div>
        </div>
      </div>
    </footer>
  );
}
