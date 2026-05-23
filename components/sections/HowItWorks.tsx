const steps = [
  {
    number: "01",
    title: "Create Your Free Account",
    description:
      "Sign up in 60 seconds. No credit card needed. Tell us your yoga goals and we'll match you with the perfect teacher.",
    icon: "👤",
  },
  {
    number: "02",
    title: "Pick a Class or Teacher",
    description:
      "Browse 50+ group classes per week or choose a private teacher for 1-on-1 sessions. Filter by style, time, and level.",
    icon: "🔍",
  },
  {
    number: "03",
    title: "Join Live via Google Meet",
    description:
      "Get your Meet link by email. Join from your phone, tablet, or laptop — no downloads, no fuss. Your teacher sees and guides you in real time.",
    icon: "📱",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Start Your Journey in 3 Simple Steps
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From signup to your first live class in under 5 minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-purple-200 via-purple-400 to-purple-200" />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-8 text-center"
            >
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
                {step.icon}
              </div>
              <div className="absolute top-4 right-4 text-5xl font-bold text-gray-50 select-none">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/signup"
            className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-full text-lg transition-colors"
          >
            Book Your Free Class Now →
          </a>
          <p className="mt-3 text-sm text-gray-400">No credit card required</p>
        </div>
      </div>
    </section>
  );
}
