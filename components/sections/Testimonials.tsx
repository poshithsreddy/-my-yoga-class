import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    location: "Sydney, NSW",
    avatar: "S",
    bg: "bg-purple-100 text-purple-700",
    rating: 5,
    text: "I had chronic lower back pain for 3 years. After 6 weeks with my teacher Priya, it's completely gone. I do 3 sessions a week and it's the best $99 I spend each month.",
    plan: "1-on-1 Starter",
  },
  {
    name: "James K.",
    location: "Melbourne, VIC",
    avatar: "J",
    bg: "bg-orange-100 text-orange-700",
    rating: 5,
    text: "As a tradie, I was sceptical about yoga. My teacher Arjun built a program around my work injuries. I'm stronger, more flexible, and sleeping better. No studio would do this.",
    plan: "1-on-1 Regular",
  },
  {
    name: "Emma T.",
    location: "Brisbane, QLD",
    avatar: "E",
    bg: "bg-green-100 text-green-700",
    rating: 5,
    text: "The group classes are brilliant. 6am sessions fit perfectly before the kids wake up. The community is so supportive and the teachers are world-class. Highly recommend!",
    plan: "Group Classes",
  },
  {
    name: "Pita F.",
    location: "Perth, WA",
    avatar: "P",
    bg: "bg-blue-100 text-blue-700",
    rating: 5,
    text: "Being in Perth, I struggled to find good yoga teachers nearby. My Yoga Class connected me with an amazing teacher in a different timezone that perfectly fits my schedule.",
    plan: "1-on-1 Starter",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Real Results from Real Australians
          </h2>
          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
            ))}
            <span className="ml-2 text-gray-700 font-semibold">4.9 average from 12,000+ students</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${t.bg} flex items-center justify-center font-bold text-sm`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location} · {t.plan}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
