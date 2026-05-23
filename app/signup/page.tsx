"use client";
import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const goals = [
  "Improve flexibility", "Relieve back/joint pain", "Manage stress & anxiety",
  "Lose weight", "Build strength", "Prenatal/postnatal", "Better sleep", "General wellness",
];

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", password: "", goal: "", experience: "", timezone: "Australia/Sydney",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) { setStep(2); return; }
    setLoading(true);
    // TODO: integrate Supabase auth + create profile — see lib/supabase/client.ts
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-orange-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">MYC</span>
            </div>
            <span className="font-bold text-gray-900 text-xl">
              My Yoga <span className="text-purple-600">Class</span>
            </span>
          </Link>
        </div>

        {/* Free trial badge */}
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6 text-center">
          <p className="text-orange-700 font-semibold">🎉 Your first class is completely FREE</p>
          <p className="text-orange-600 text-sm mt-0.5">No credit card required</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                  step >= s ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-400"
                }`}>
                  {step > s ? <Check size={14} /> : s}
                </div>
                {s < 2 && <div className={`flex-1 h-0.5 w-10 ${step > s ? "bg-purple-600" : "bg-gray-100"}`} />}
              </div>
            ))}
            <span className="text-sm text-gray-400 ml-2">Step {step} of 2</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Create your account</h1>
                <p className="text-gray-500 text-sm mb-4">Free to join. No credit card needed.</p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                  <input
                    type="text" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <input
                    type="email" required value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <input
                    type="password" required value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min. 8 characters"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    minLength={8}
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-xl font-bold text-gray-900 mb-1">What&apos;s your main yoga goal?</h2>
                <p className="text-gray-500 text-sm mb-4">We&apos;ll match you with the best teacher and classes.</p>

                <div className="grid grid-cols-2 gap-2">
                  {goals.map((goal) => (
                    <button
                      key={goal} type="button"
                      onClick={() => setForm({ ...form, goal })}
                      className={`text-left px-3 py-2.5 rounded-xl border text-sm transition-colors ${
                        form.goal === goal
                          ? "border-purple-500 bg-purple-50 text-purple-700 font-medium"
                          : "border-gray-200 text-gray-600 hover:border-purple-300"
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Experience level</label>
                  <select
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Select level</option>
                    <option value="beginner">Beginner – I&apos;m new to yoga</option>
                    <option value="some">Some experience – a few classes</option>
                    <option value="regular">Regular – I practice weekly</option>
                    <option value="advanced">Advanced – daily practice</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Your timezone</label>
                  <select
                    value={form.timezone}
                    onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="Australia/Sydney">AEST – Sydney / Melbourne / Brisbane</option>
                    <option value="Australia/Adelaide">ACST – Adelaide / Darwin</option>
                    <option value="Australia/Perth">AWST – Perth</option>
                    <option value="Pacific/Auckland">NZST – Auckland</option>
                  </select>
                </div>
              </>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl transition-colors text-lg mt-2"
            >
              {loading ? "Creating account..." : step === 1 ? "Continue →" : "Book My Free Class 🎉"}
            </button>
          </form>

          {step === 1 && (
            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link href="/login" className="text-purple-600 font-semibold hover:underline">
                Log in
              </Link>
            </p>
          )}

          <p className="mt-4 text-center text-xs text-gray-400">
            By signing up you agree to our{" "}
            <Link href="/terms" className="underline">Terms</Link> and{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
