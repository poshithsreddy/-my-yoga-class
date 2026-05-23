import Link from "next/link";
import { Star } from "lucide-react";

const teachers = [
  {
    id: "1",
    name: "Priya Sharma",
    title: "Hatha & Therapeutic Yoga",
    rating: 5.0,
    reviews: 312,
    experience: "12 years",
    specialties: ["Back Pain", "Seniors", "Flexibility"],
    emoji: "🧘‍♀️",
    bg: "from-purple-100 to-violet-200",
  },
  {
    id: "2",
    name: "Arjun Mehta",
    title: "Power Yoga & Vinyasa",
    rating: 4.9,
    reviews: 278,
    experience: "9 years",
    specialties: ["Fitness", "Weight Loss", "Strength"],
    emoji: "🏋️",
    bg: "from-orange-100 to-amber-200",
  },
  {
    id: "3",
    name: "Divya Nair",
    title: "Prenatal & Women's Wellness",
    rating: 5.0,
    reviews: 195,
    experience: "8 years",
    specialties: ["Prenatal", "Postnatal", "Hormonal Health"],
    emoji: "🌸",
    bg: "from-pink-100 to-rose-200",
  },
  {
    id: "4",
    name: "Ravi Kumar",
    title: "Meditation & Pranayama",
    rating: 4.8,
    reviews: 443,
    experience: "15 years",
    specialties: ["Stress Relief", "Anxiety", "Sleep"],
    emoji: "☮️",
    bg: "from-green-100 to-emerald-200",
  },
  {
    id: "5",
    name: "Ananya Singh",
    title: "Ashtanga & Flexibility",
    rating: 4.9,
    reviews: 167,
    experience: "7 years",
    specialties: ["Flexibility", "Advanced", "Athletes"],
    emoji: "🌟",
    bg: "from-blue-100 to-sky-200",
  },
  {
    id: "6",
    name: "Dr. Kaviya Rao",
    title: "Therapeutic & Chair Yoga",
    rating: 5.0,
    reviews: 289,
    experience: "11 years",
    specialties: ["Seniors", "Injury Recovery", "Gentle"],
    emoji: "🌿",
    bg: "from-teal-100 to-cyan-200",
  },
];

export default function TeacherShowcase() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Meet Our Expert Teachers
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Every teacher is certified, background-checked, and has completed our 5-stage vetting process.
            200+ years of combined yoga experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((t) => (
            <div
              key={t.id}
              className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group"
            >
              {/* Avatar area */}
              <div className={`bg-gradient-to-br ${t.bg} h-40 flex items-center justify-center`}>
                <span className="text-7xl">{t.emoji}</span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{t.name}</h3>
                    <p className="text-gray-500 text-sm">{t.title}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900 text-sm">{t.rating}</span>
                  </div>
                </div>

                <p className="text-gray-400 text-xs mb-3">
                  {t.reviews} reviews · {t.experience} experience
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {t.specialties.map((s) => (
                    <span
                      key={s}
                      className="bg-purple-50 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/teachers/${t.id}`}
                  className="block w-full text-center bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm"
                >
                  View Profile &amp; Book
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/teachers"
            className="inline-flex items-center gap-2 border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            View All Teachers →
          </Link>
        </div>
      </div>
    </section>
  );
}
