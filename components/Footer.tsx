import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">MYC</span>
              </div>
              <span className="font-bold text-white text-lg">
                My Yoga <span className="text-purple-400">Class</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Expert yoga teachers, live online. Tailored for Australians — from Bondi to Byron Bay.
            </p>
            <p className="mt-4 text-sm text-gray-500">🇦🇺 Proudly serving Australia</p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/teachers" className="hover:text-white transition-colors">Find a Teacher</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/signup" className="hover:text-white transition-colors">Book Free Class</Link></li>
              <li><Link href="/dashboard/student" className="hover:text-white transition-colors">Student Dashboard</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/teach" className="hover:text-white transition-colors">Teach With Us</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/refunds" className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-gray-500">ABN: [Your ABN Here]</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2025 My Yoga Class Pty Ltd. All rights reserved.</p>
          <p className="text-sm text-gray-500">
            Prices in <span className="text-gray-300 font-medium">AUD</span>. Payments secured by{" "}
            <span className="text-gray-300 font-medium">Stripe</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
