import Link from "next/link";
import { Star, Users, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-orange-50 pt-16 pb-24">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5MzMzZWEiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
              🇦🇺 Australia&apos;s Premier Online Yoga Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Live Online Yoga with{" "}
              <span className="text-purple-600">Expert Teachers</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              1-on-1 &amp; Group Classes — Available 24/7, Live via Google Meet.
              <br className="hidden sm:block" />
              No commute. No studio fees. Just yoga, from home.
            </p>

            {/* Trust stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400 fill-yellow-400" size={18} />
                <span className="font-semibold text-gray-900">4.9</span>
                <span className="text-gray-500 text-sm">avg. rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-purple-500" size={18} />
                <span className="font-semibold text-gray-900">12,000+</span>
                <span className="text-gray-500 text-sm">students</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-orange-500" size={18} />
                <span className="font-semibold text-gray-900">50+</span>
                <span className="text-gray-500 text-sm">classes/week</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-colors shadow-lg shadow-orange-200"
              >
                Book Your Free Class
              </Link>
              <Link
                href="/teachers"
                className="inline-flex items-center justify-center border-2 border-gray-300 hover:border-purple-600 text-gray-700 hover:text-purple-600 font-semibold px-8 py-4 rounded-full text-lg transition-colors"
              >
                Browse Teachers
              </Link>
            </div>
            <p className="mt-3 text-sm text-gray-400">✓ No credit card required &nbsp;·&nbsp; ✓ Cancel anytime</p>
          </div>

          {/* Right: Image placeholder / stats card */}
          <div className="relative hidden lg:block">
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden aspect-[4/5]">
              {/* Using a placeholder gradient as hero image */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🧘‍♀️</div>
                  <p className="text-purple-700 font-semibold text-lg">Live 1-on-1 Yoga Session</p>
                  <p className="text-gray-500 text-sm mt-1">via Google Meet · AEST timezone</p>
                </div>
              </div>

              {/* Floating review card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-lg flex-shrink-0">
                    S
                  </div>
                  <div>
                    <div className="flex gap-0.5 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 text-sm">
                      &quot;My back pain is gone after 6 weeks. Best investment I&apos;ve made!&quot;
                    </p>
                    <p className="text-gray-400 text-xs mt-1">Sarah M. · Sydney, NSW</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-orange-500 text-white rounded-2xl px-4 py-3 shadow-lg">
              <div className="text-2xl font-bold">FREE</div>
              <div className="text-xs">First Class</div>
            </div>
          </div>
        </div>

        {/* Media logos */}
        <div className="mt-16 pt-10 border-t border-gray-100">
          <p className="text-center text-sm text-gray-400 mb-6">As featured in</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-40 grayscale">
            {["The Australian", "Body+Soul", "Women's Health", "Wellbeing Mag", "Yoga Journal AU"].map((logo) => (
              <span key={logo} className="text-gray-600 font-semibold text-sm sm:text-base tracking-wide">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
