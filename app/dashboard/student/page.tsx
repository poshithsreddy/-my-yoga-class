import Header from "@/components/Header";
import Link from "next/link";
import { Calendar, Clock, Video, Star, CreditCard } from "lucide-react";

const upcomingClasses = [
  { id: "1", teacher: "Priya Sharma", type: "1-on-1", title: "Therapeutic Hatha", date: "Mon 26 May", time: "7:00 AM AEST", meetLink: "#" },
  { id: "2", teacher: "Ravi Kumar", type: "Group", title: "Morning Meditation", date: "Wed 28 May", time: "6:30 AM AEST", meetLink: "#" },
];

const pastClasses = [
  { id: "3", teacher: "Priya Sharma", title: "Back Pain Relief Flow", date: "Mon 19 May", rating: 5 },
  { id: "4", teacher: "Arjun Mehta", title: "Power Vinyasa", date: "Sat 17 May", rating: 4 },
];

export default function StudentDashboard() {
  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Good morning, Sarah 🧘‍♀️</h1>
              <p className="text-gray-500">You have {upcomingClasses.length} upcoming classes this week</p>
            </div>
            <Link
              href="/teachers"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-full transition-colors text-sm"
            >
              + Book a Class
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Classes Completed", value: "24", icon: "✅", color: "text-green-600" },
              { label: "This Month", value: "6", icon: "📅", color: "text-purple-600" },
              { label: "Avg. Rating Given", value: "4.9", icon: "⭐", color: "text-yellow-600" },
              { label: "Streak", value: "12 days", icon: "🔥", color: "text-orange-600" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Upcoming classes */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-bold text-gray-900 text-lg">Upcoming Classes</h2>
              {upcomingClasses.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
                  <p className="text-gray-400 mb-4">No upcoming classes yet</p>
                  <Link href="/teachers" className="text-purple-600 font-semibold hover:underline">
                    Book your first class →
                  </Link>
                </div>
              ) : (
                upcomingClasses.map((cls) => (
                  <div key={cls.id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                    <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Video size={22} className="text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          cls.type === "1-on-1" ? "bg-purple-100 text-purple-700" : "bg-green-100 text-green-700"
                        }`}>
                          {cls.type}
                        </span>
                      </div>
                      <p className="font-semibold text-gray-900">{cls.title}</p>
                      <p className="text-gray-500 text-sm">with {cls.teacher}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><Calendar size={12} />{cls.date}</span>
                        <span className="flex items-center gap-1"><Clock size={12} />{cls.time}</span>
                      </div>
                    </div>
                    <a
                      href={cls.meetLink}
                      className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shrink-0"
                    >
                      Join
                    </a>
                  </div>
                ))
              )}

              {/* Past classes */}
              <h2 className="font-bold text-gray-900 text-lg mt-6">Past Classes</h2>
              {pastClasses.map((cls) => (
                <div key={cls.id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🧘</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{cls.title}</p>
                    <p className="text-gray-500 text-sm">with {cls.teacher} · {cls.date}</p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(cls.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-yellow-400" />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right sidebar */}
            <div className="space-y-4">
              {/* Subscription */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CreditCard size={18} className="text-purple-600" />
                  Your Plan
                </h3>
                <div className="bg-purple-50 rounded-xl p-4 mb-4">
                  <p className="font-bold text-purple-700">1-on-1 Starter</p>
                  <p className="text-purple-600 text-sm">AUD $99/month</p>
                  <p className="text-gray-500 text-xs mt-1">2 of 4 sessions used this month</p>
                  <div className="mt-2 bg-white rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full w-1/2" />
                  </div>
                </div>
                <Link
                  href="/pricing"
                  className="block w-full text-center text-purple-600 hover:text-purple-700 text-sm font-medium"
                >
                  Upgrade plan →
                </Link>
              </div>

              {/* Quick links */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3">Quick Links</h3>
                <div className="space-y-2">
                  {[
                    { label: "Browse teachers", href: "/teachers" },
                    { label: "View all classes", href: "/teachers" },
                    { label: "My billing", href: "/dashboard/student/billing" },
                    { label: "Account settings", href: "/dashboard/student/settings" },
                  ].map((link) => (
                    <Link key={link.href} href={link.href} className="block text-gray-600 hover:text-purple-600 text-sm py-1 hover:pl-1 transition-all">
                      → {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
