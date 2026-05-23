import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Star, Search } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find a Yoga Teacher – My Yoga Class | Australia",
  description: "Browse certified online yoga teachers. Filter by style, availability, and specialty. Book a free trial today.",
};

const teachers = [
  { id: "1", name: "Priya Sharma", title: "Hatha & Therapeutic Yoga", rating: 5.0, reviews: 312, experience: "12 years", specialties: ["Back Pain", "Seniors", "Flexibility", "Hatha"], emoji: "🧘‍♀️", bg: "from-purple-100 to-violet-200", price: 99 },
  { id: "2", name: "Arjun Mehta", title: "Power Yoga & Vinyasa", rating: 4.9, reviews: 278, experience: "9 years", specialties: ["Fitness", "Weight Loss", "Vinyasa", "Strength"], emoji: "🏋️", bg: "from-orange-100 to-amber-200", price: 99 },
  { id: "3", name: "Divya Nair", title: "Prenatal & Women's Wellness", rating: 5.0, reviews: 195, experience: "8 years", specialties: ["Prenatal", "Postnatal", "Women's Health"], emoji: "🌸", bg: "from-pink-100 to-rose-200", price: 99 },
  { id: "4", name: "Ravi Kumar", title: "Meditation & Pranayama", rating: 4.8, reviews: 443, experience: "15 years", specialties: ["Stress Relief", "Anxiety", "Sleep", "Meditation"], emoji: "☮️", bg: "from-green-100 to-emerald-200", price: 99 },
  { id: "5", name: "Ananya Singh", title: "Ashtanga & Flexibility", rating: 4.9, reviews: 167, experience: "7 years", specialties: ["Flexibility", "Advanced", "Ashtanga"], emoji: "🌟", bg: "from-blue-100 to-sky-200", price: 99 },
  { id: "6", name: "Dr. Kaviya Rao", title: "Therapeutic & Chair Yoga", rating: 5.0, reviews: 289, experience: "11 years", specialties: ["Seniors", "Injury Recovery", "Gentle", "Therapeutic"], emoji: "🌿", bg: "from-teal-100 to-cyan-200", price: 99 },
  { id: "7", name: "Vikram Das", title: "Yin Yoga & Restorative", rating: 4.9, reviews: 201, experience: "10 years", specialties: ["Yin", "Restorative", "Stress", "Flexibility"], emoji: "🌙", bg: "from-indigo-100 to-blue-200", price: 99 },
  { id: "8", name: "Meera Patel", title: "Kundalini & Breathwork", rating: 4.8, reviews: 134, experience: "6 years", specialties: ["Kundalini", "Breathwork", "Energy", "Spiritual"], emoji: "✨", bg: "from-yellow-100 to-amber-200", price: 99 },
];

export default function TeachersPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Find Your Perfect Yoga Teacher
            </h1>
            <p className="text-gray-500">
              {teachers.length} certified teachers available · All time zones · AEST-friendly
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Search bar (static for now) */}
          <div className="flex gap-3 mb-8">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, specialty, or style..."
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
              />
            </div>
            <select className="px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>All Styles</option>
              <option>Hatha</option>
              <option>Vinyasa</option>
              <option>Ashtanga</option>
              <option>Yin</option>
              <option>Restorative</option>
              <option>Prenatal</option>
            </select>
          </div>

          {/* Teacher grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teachers.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className={`bg-gradient-to-br ${t.bg} h-36 flex items-center justify-center`}>
                  <span className="text-6xl">{t.emoji}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="font-bold text-gray-900">{t.name}</h3>
                      <p className="text-gray-500 text-xs">{t.title}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold text-gray-900 text-sm">{t.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs mb-3">{t.reviews} reviews · {t.experience}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {t.specialties.slice(0, 3).map((s) => (
                      <span key={s} className="bg-purple-50 text-purple-700 text-xs px-2 py-0.5 rounded-full">
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      From <span className="font-bold text-gray-900">AUD ${t.price}</span>/mo
                    </span>
                    <Link
                      href={`/teachers/${t.id}`}
                      className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      View &amp; Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
