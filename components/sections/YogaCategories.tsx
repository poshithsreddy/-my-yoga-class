import Link from "next/link";

const categories = [
  {
    emoji: "💪",
    title: "Flexibility & Strength",
    description: "Build a strong, supple body with targeted flows",
    color: "from-violet-50 to-purple-100",
    border: "border-purple-200",
  },
  {
    emoji: "🌿",
    title: "Stress & Anxiety Relief",
    description: "Calm your nervous system through breathwork & yoga",
    color: "from-green-50 to-emerald-100",
    border: "border-green-200",
  },
  {
    emoji: "🦴",
    title: "Back & Joint Pain",
    description: "Therapeutic yoga to ease chronic pain and stiffness",
    color: "from-blue-50 to-sky-100",
    border: "border-blue-200",
  },
  {
    emoji: "🤰",
    title: "Prenatal & Postnatal",
    description: "Safe, nurturing yoga for every stage of motherhood",
    color: "from-pink-50 to-rose-100",
    border: "border-pink-200",
  },
  {
    emoji: "🔥",
    title: "Weight Loss & Fitness",
    description: "Dynamic power yoga to boost metabolism and tone",
    color: "from-orange-50 to-amber-100",
    border: "border-orange-200",
  },
  {
    emoji: "🧓",
    title: "Yoga for Seniors",
    description: "Gentle, accessible yoga for 55+ to stay active",
    color: "from-yellow-50 to-lime-100",
    border: "border-yellow-200",
  },
  {
    emoji: "🧘",
    title: "Meditation & Mindfulness",
    description: "Guided practices for deep calm and mental clarity",
    color: "from-indigo-50 to-violet-100",
    border: "border-indigo-200",
  },
  {
    emoji: "⚡",
    title: "Power Yoga & Vinyasa",
    description: "High-energy flows to challenge and invigorate",
    color: "from-red-50 to-orange-100",
    border: "border-red-200",
  },
];

export default function YogaCategories() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Yoga for Every Goal
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Whether you&apos;re managing pain, building strength, or finding calm — we have a teacher and class for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={`/teachers?category=${encodeURIComponent(cat.title)}`}
              className={`group bg-gradient-to-br ${cat.color} border ${cat.border} rounded-2xl p-6 hover:shadow-md transition-all hover:-translate-y-1`}
            >
              <div className="text-4xl mb-4">{cat.emoji}</div>
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors">
                {cat.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{cat.description}</p>
              <div className="mt-4 text-purple-600 text-sm font-medium group-hover:translate-x-1 transition-transform inline-block">
                Find teachers →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
