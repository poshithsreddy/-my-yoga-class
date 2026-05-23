import Header from "@/components/Header";
import Link from "next/link";
import { Calendar, DollarSign, Users, Star } from "lucide-react";

const upcomingBookings = [
  { id: "1", student: "Sarah M.", type: "1-on-1", title: "Back Pain Relief", date: "Mon 26 May", time: "7:00 AM AEST", meetLink: "#" },
  { id: "2", student: "Group Class (8 students)", type: "Group", title: "Morning Hatha Flow", date: "Tue 27 May", time: "6:30 AM AEST", meetLink: "#" },
];

export default function TeacherDashboard() {
  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard 🧘‍♀️</h1>
              <p className="text-gray-500">Priya Sharma · Hatha & Therapeutic Yoga</p>
            </div>
            <button className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-2.5 rounded-full transition-colors text-sm">
              + Add Availability
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: "This Month Earnings", value: "AUD $892", icon: DollarSign, color: "text-green-600 bg-green-50" },
              { label: "Sessions This Month", value: "24", icon: Calendar, color: "text-purple-600 bg-purple-50" },
              { label: "Active Students", value: "18", icon: Users, color: "text-blue-600 bg-blue-50" },
              { label: "Average Rating", value: "5.0 ⭐", icon: Star, color: "text-yellow-600 bg-yellow-50" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm">
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                  <stat.icon size={18} />
                </div>
                <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Upcoming sessions */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-bold text-gray-900 text-lg">Upcoming Sessions</h2>
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                  <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                    🧘
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        booking.type === "1-on-1" ? "bg-purple-100 text-purple-700" : "bg-green-100 text-green-700"
                      }`}>
                        {booking.type}
                      </span>
                    </div>
                    <p className="font-semibold text-gray-900">{booking.title}</p>
                    <p className="text-gray-500 text-sm">Student: {booking.student}</p>
                    <p className="text-gray-400 text-xs mt-1">{booking.date} · {booking.time}</p>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <a
                      href={booking.meetLink}
                      className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors text-center"
                    >
                      Start Session
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Payout */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <DollarSign size={18} className="text-green-600" />
                  Payouts
                </h3>
                <div className="bg-green-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Next payout</p>
                  <p className="text-2xl font-bold text-green-700">AUD $446</p>
                  <p className="text-gray-400 text-xs mt-1">Paid out every 2 weeks via Stripe</p>
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  You earn 80% of each session fee. Payouts processed automatically via Stripe Connect.
                </p>
              </div>

              {/* Meet link */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3">Your Google Meet Link</h3>
                <input
                  type="text"
                  placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button className="mt-2 w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium py-2 rounded-lg transition-colors">
                  Save Meet Link
                </button>
                <p className="text-xs text-gray-400 mt-2">
                  This link will be shared with students upon booking confirmation.
                </p>
              </div>

              {/* Quick links */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3">Quick Links</h3>
                <div className="space-y-2">
                  {[
                    { label: "Edit my profile", href: "/dashboard/teacher/profile" },
                    { label: "View my reviews", href: "/dashboard/teacher/reviews" },
                    { label: "Payout history", href: "/dashboard/teacher/payouts" },
                    { label: "Account settings", href: "/dashboard/teacher/settings" },
                  ].map((link) => (
                    <Link key={link.href} href={link.href} className="block text-gray-600 hover:text-purple-600 text-sm py-1 transition-colors">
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
