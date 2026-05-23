import Link from "next/link";

export default function FreeTrialBanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-6xl mb-6">🧘‍♀️</div>
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight">
          Your First Class is on Us.
          <br className="hidden sm:block" />
          No Credit Card Required.
        </h2>
        <p className="text-purple-200 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
          Join thousands of Australians who have transformed their wellbeing with live online yoga.
          Try a group class or 1-on-1 session — completely free.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-full text-xl transition-colors shadow-xl shadow-orange-900/30"
          >
            Book Free Class Now
          </Link>
          <Link
            href="/teachers"
            className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold px-10 py-4 rounded-full text-xl transition-colors border border-white/30"
          >
            Browse Teachers
          </Link>
        </div>
        <p className="mt-6 text-purple-300 text-sm">
          ✓ No commitment &nbsp;·&nbsp; ✓ AEST-friendly times &nbsp;·&nbsp; ✓ Cancel anytime
        </p>
      </div>
    </section>
  );
}
