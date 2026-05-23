import { Check, X } from "lucide-react";

const rows = [
  { feature: "Cost", us: "From AUD $49/mo", them: "AUD $150–$300/mo" },
  { feature: "Location", us: "Anywhere in Australia", them: "Fixed studio location" },
  { feature: "Schedule flexibility", us: "24/7, choose your time", them: "Fixed timetable only" },
  { feature: "Class size (1-on-1)", us: "Just you & your teacher", them: "Usually unavailable" },
  { feature: "Private feedback", us: "Real-time corrections", them: "Limited in large classes" },
  { feature: "Trial / Free class", us: "Yes — free first class", them: "Rarely offered" },
  { feature: "Cancel anytime", us: "Yes, no lock-in", them: "Often 3–12 month contract" },
  { feature: "Teacher vetting", us: "5-stage vetting process", them: "Varies by studio" },
];

const boolRows = [
  { feature: "Record & replay sessions", us: true, them: false },
  { feature: "Progress tracking", us: true, them: false },
  { feature: "Multiple yoga styles", us: true, them: false },
];

export default function ComparisonTable() {
  return (
    <section className="py-20 bg-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            My Yoga Class vs. Local Studios
          </h2>
          <p className="text-lg text-gray-500">
            Why thousands of Australians are switching to online yoga.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 bg-gray-900 text-white px-6 py-4">
            <div className="font-semibold">Feature</div>
            <div className="text-center font-bold text-purple-300">My Yoga Class</div>
            <div className="text-center font-semibold text-gray-400">Local Studio</div>
          </div>

          {/* Text comparison rows */}
          {rows.map((row, idx) => (
            <div
              key={idx}
              className={`grid grid-cols-3 px-6 py-4 border-b border-gray-50 ${idx % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
            >
              <div className="text-gray-700 font-medium text-sm">{row.feature}</div>
              <div className="text-center text-purple-700 font-semibold text-sm">{row.us}</div>
              <div className="text-center text-gray-400 text-sm">{row.them}</div>
            </div>
          ))}

          {/* Boolean rows */}
          {boolRows.map((row, idx) => (
            <div
              key={idx}
              className={`grid grid-cols-3 px-6 py-4 border-b border-gray-50 ${(rows.length + idx) % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
            >
              <div className="text-gray-700 font-medium text-sm">{row.feature}</div>
              <div className="flex justify-center">
                {row.us ? (
                  <Check size={18} className="text-green-500" />
                ) : (
                  <X size={18} className="text-red-400" />
                )}
              </div>
              <div className="flex justify-center">
                {row.them ? (
                  <Check size={18} className="text-green-500" />
                ) : (
                  <X size={18} className="text-red-400" />
                )}
              </div>
            </div>
          ))}

          {/* Footer CTA */}
          <div className="bg-purple-600 px-6 py-6 text-center">
            <p className="text-white font-semibold mb-3">
              Join 12,000+ Australians already practising with My Yoga Class
            </p>
            <a
              href="/signup"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-full transition-colors"
            >
              Book Your Free Class →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
