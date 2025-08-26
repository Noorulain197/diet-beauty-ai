"use client";

import { useState } from "react";
import remarkGfm from "remark-gfm";
import ReactMarkdown from "react-markdown"; // 👈 Markdown Renderer

export default function GetStartedPage() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    weight: "",
    skinType: "",
    goals: "",
  });

  const [plan, setPlan] = useState(null);

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle Submit
 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("/api/generate-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok || !data.ok) {
      throw new Error(data.error || "🚨 Backend response not ok");
    }

    setPlan(data.reply);
  } catch (err) {
    console.error("❌ Error connecting to API:", err);
    alert("🚨 Error: " + err.message);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-white to-purple-100 p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left: Form */}
        <div>
          <h1 className="text-3xl font-extrabold text-center text-pink-600 mb-6">
            Get Your Personalized Plan
          </h1>
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={form.age}
              onChange={handleChange}
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={form.weight}
              onChange={handleChange}
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
            <select
              name="skinType"
              value={form.skinType}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 bg-white"
              required
            >
              <option value="">Select skin type</option>
              <option value="oily">Oily</option>
              <option value="dry">Dry</option>
              <option value="combination">Combination</option>
              <option value="sensitive">Sensitive</option>
            </select>
            <textarea
              name="goals"
              placeholder="Your Health / Beauty Goals"
              value={form.goals}
              onChange={handleChange}
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 outline-none"
              rows="4"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 focus:ring-2 focus:ring-pink-400 shadow-md transition"
            >
              Generate My Plan
            </button>
          </form>
        </div>

        {/* Right: AI Plan Output */}
       <div className="bg-black text-white rounded-2xl shadow-lg p-6 space-y-6 overflow-y-auto">
  <h2 className="text-2xl font-bold text-pink-400">Your Personalized Plan</h2>
  {plan ? (
    <div className="prose prose-pink max-w-none text-gray-200">
      <ReactMarkdown>{plan}</ReactMarkdown>
    </div>
  ) : (
    <p className="text-gray-400 text-center mt-10">
      ✨ Fill out the form to see your plan here...
    </p>
  )}
</div>
      </div>
    </div>
  );
}
