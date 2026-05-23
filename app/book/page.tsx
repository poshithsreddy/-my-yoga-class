"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Link from "next/link";
import { Calendar, Clock, Video } from "lucide-react";

const timeSlots = [
  "Mon 26 May · 6:00 AM AEST",
  "Mon 26 May · 7:00 PM AEST",
  "Wed 28 May · 6:00 AM AEST",
  "Wed 28 May · 12:00 PM AEST",
  "Fri 30 May · 7:00 AM AEST",
  "Sat 31 May · 8:00 AM AEST",
];

export default function BookPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);

  const handleBook = async () => {
    if (!selected) return;
    setLoading(true);
    // TODO: call /api/bookings with teacherId, sessionType='free_trial', scheduledAt
    await new Promise((r) => setTimeout(r, 1000));
    setBooked(true);
    setLoading(false);
  };

  if (booked) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">You&apos;re booked!</h1>
            <p className="text-gray-500 mb-6">
              Your free trial class has been confirmed for{" "}
              <span className="font-semibold text-gray-800">{selected}</span>.
              <br /><br />
              A Google Meet link will be sent to your email 30 minutes before the session.
            </p>
            <Link
              href="/dashboard/student"
              className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-8 text-white">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
                  🧘‍♀️
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Book Your Free Trial</h1>
                  <p className="text-purple-200">with Priya Sharma · Hatha & Therapeutic Yoga</p>
                </div>
              </div>
            </div>

            <div className="p-8">
              {/* Session info */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Clock, label: "Duration", value: "60 minutes" },
                  { icon: Video, label: "Platform", value: "Google Meet" },
                  { icon: Calendar, label: "Booking", value: "Free trial" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
                    <Icon size={18} className="text-purple-500 mx-auto mb-1" />
                    <p className="text-xs text-gray-400">{label}</p>
                    <p className="font-semibold text-gray-800 text-sm">{value}</p>
                  </div>
                ))}
              </div>

              {/* Time slot picker */}
              <h2 className="font-bold text-gray-900 mb-4">Choose a Time (AEST)</h2>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelected(slot)}
                    className={`px-4 py-3 rounded-xl border text-sm transition-colors text-left ${
                      selected === slot
                        ? "border-purple-500 bg-purple-50 text-purple-700 font-semibold"
                        : "border-gray-200 text-gray-600 hover:border-purple-300"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <button
                onClick={handleBook}
                disabled={!selected || loading}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-colors text-lg"
              >
                {loading ? "Confirming..." : "Confirm Free Session →"}
              </button>

              <p className="text-center text-sm text-gray-400 mt-3">
                No credit card required. You&apos;ll get a Meet link by email.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
