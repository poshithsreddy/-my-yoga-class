import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Star, Clock, Calendar, Video, Shield } from "lucide-react";

const teachers: Record<string, {
  id: string; name: string; title: string; bio: string;
  rating: number; reviews: number; experience: string;
  specialties: string[]; emoji: string; bg: string;
  certifications: string[]; languages: string[];
}> = {
  "1": {
    id: "1", name: "Priya Sharma", title: "Hatha & Therapeutic Yoga",
    bio: "With 12 years of teaching experience, Priya specialises in therapeutic approaches to yoga, helping students overcome chronic pain and build lasting strength. She holds a Master's degree in Yoga Therapy and has worked with 500+ students across Australia and internationally.",
    rating: 5.0, reviews: 312, experience: "12 years",
    specialties: ["Back Pain Relief", "Seniors Yoga", "Flexibility", "Hatha Yoga", "Injury Recovery"],
    emoji: "🧘‍♀️", bg: "from-purple-100 to-violet-200",
    certifications: ["RYT-500 Yoga Alliance", "Yoga Therapy Cert.", "Ayurveda Wellness"],
    languages: ["English", "Hindi"],
  },
  "2": {
    id: "2", name: "Arjun Mehta", title: "Power Yoga & Vinyasa",
    bio: "Arjun brings high-energy, results-focused yoga to his students. A former competitive athlete, he understands how to use yoga to improve physical performance, build strength, and lose weight sustainably. His classes are challenging, fun, and deeply rewarding.",
    rating: 4.9, reviews: 278, experience: "9 years",
    specialties: ["Power Yoga", "Vinyasa Flow", "Weight Loss", "Athletic Performance", "Strength"],
    emoji: "🏋️", bg: "from-orange-100 to-amber-200",
    certifications: ["RYT-300 Yoga Alliance", "Sports Yoga Cert.", "Nutrition Coach"],
    languages: ["English", "Gujarati"],
  },
};

export default function TeacherProfilePage({ params }: { params: { id: string } }) {
  const teacher = teachers[params.id] ?? teachers["1"];

  const timeSlots = [
    "Mon 6:00 AM AEST", "Mon 7:00 PM AEST",
    "Wed 6:00 AM AEST", "Wed 12:00 PM AEST",
    "Fri 7:00 AM AEST", "Sat 8:00 AM AEST",
  ];

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen pb-20">
        {/* Hero */}
        <div className={`bg-gradient-to-br ${teacher.bg} pt-12 pb-20`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-8 items-start sm:items-center">
            <div className="w-28 h-28 rounded-3xl bg-white/60 flex items-center justify-center text-6xl shadow-lg flex-shrink-0">
              {teacher.emoji}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{teacher.name}</h1>
              <p className="text-gray-600 text-lg mb-3">{teacher.title}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-bold text-gray-900">{teacher.rating}</span>
                  <span className="text-gray-500">({teacher.reviews} reviews)</span>
                </div>
                <span className="text-gray-500">{teacher.experience} experience</span>
                <div className="flex items-center gap-1 text-green-600 font-medium">
                  <Shield size={14} />
                  <span>Verified Teacher</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left column */}
            <div className="lg:col-span-2 space-y-6">
              {/* About */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-gray-900 text-lg mb-3">About {teacher.name}</h2>
                <p className="text-gray-600 leading-relaxed">{teacher.bio}</p>
              </div>

              {/* Specialties */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-gray-900 text-lg mb-4">Specialties</h2>
                <div className="flex flex-wrap gap-2">
                  {teacher.specialties.map((s) => (
                    <span key={s} className="bg-purple-50 text-purple-700 font-medium px-3 py-1.5 rounded-full text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-gray-900 text-lg mb-4">Certifications</h2>
                <ul className="space-y-2">
                  {teacher.certifications.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-gray-600">
                      <Shield size={14} className="text-green-500" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* How sessions work */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-gray-900 text-lg mb-4">How Sessions Work</h2>
                <div className="space-y-3">
                  {[
                    { icon: Video, text: "All sessions via Zoom — join from any device" },
                    { icon: Clock, text: "60-minute sessions, recorded for 48h replay" },
                    { icon: Calendar, text: "Book 24h in advance, cancel up to 4h before" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-3">
                      <Icon size={18} className="text-purple-500 mt-0.5 shrink-0" />
                      <span className="text-gray-600 text-sm">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Booking card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-20">
                <div className="text-center mb-5">
                  <div className="text-3xl font-bold text-gray-900">AUD $99</div>
                  <div className="text-gray-500 text-sm">/month · 4 sessions</div>
                </div>

                <Link
                  href={`/book?teacher=${teacher.id}`}
                  className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl text-center transition-colors mb-3"
                >
                  Book Free Trial Session
                </Link>
                <Link
                  href="/signup?plan=starter"
                  className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl text-center transition-colors text-sm"
                >
                  Subscribe & Save
                </Link>
                <p className="text-center text-xs text-gray-400 mt-3">No credit card for trial</p>

                <hr className="my-5 border-gray-100" />

                <h3 className="font-semibold text-gray-900 mb-3 text-sm">Available Times (AEST)</h3>
                <div className="space-y-2">
                  {timeSlots.map((slot) => (
                    <div
                      key={slot}
                      className="flex items-center justify-between text-sm border border-gray-100 rounded-lg px-3 py-2 hover:border-purple-300 cursor-pointer transition-colors"
                    >
                      <span className="text-gray-600">{slot}</span>
                      <span className="text-green-500 text-xs font-medium">Open</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-4 text-center">
                  🌍 Also available in other timezones
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
