"use client";

import { motion } from "framer-motion";
import { Sparkles, Salad, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

// Navbar
function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-transparent backdrop-blur-md">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        Diet&BeautyAI
      </h1>
      <Link href="/get-started">
        <button className="px-5 py-2 bg-pink-600 text-white rounded-lg shadow-lg hover:bg-pink-700 transition text-sm md:text-base">
          Get Started
        </button>
      </Link>
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="h-[85vh] flex flex-col items-center justify-center bg-gradient-to-b from-pink-100 to-white text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold text-pink-600 leading-tight"
      >
        Welcome to Diet & Beauty AI
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl"
      >
        Smart health & beauty suggestions, powered by Artificial Intelligence
      </motion.p>

      <Link href="/get-started">
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 px-8 py-4 bg-pink-600 text-white text-lg md:text-xl font-semibold rounded-xl shadow-lg hover:bg-pink-700 flex items-center gap-2"
        >
          Get Started <ArrowRight size={20} />
        </motion.button>
      </Link>
    </section>
  );
}

// Features Section
function Features() {
  const features = [
    {
      icon: <Salad size={40} className="text-pink-500" />,
      title: "AI Diet Plans",
      desc: "Custom meal plans designed to fit your lifestyle and goals.",
    },
    {
      icon: <Sparkles size={40} className="text-purple-500" />,
      title: "Beauty Insights",
      desc: "Skin & beauty care tips powered by intelligent analysis.",
    },
    {
      icon: <Heart size={40} className="text-red-500" />,
      title: "Track Progress",
      desc: "Stay motivated by tracking your health & beauty journey.",
    },
  ];

  return (
    <section className="px-6 py-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {features.map((f, i) => (
        <div
          key={i}
          className="bg-gray-900/60 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-pink-500/20 transition text-center"
        >
          <div className="flex justify-center">{f.icon}</div>
          <h3 className="mt-4 text-xl font-semibold">{f.title}</h3>
          <p className="mt-2 text-gray-400">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="px-6 py-6 text-center border-t border-gray-800">
      <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
        <Heart size={14} className="text-pink-500" />
        All rights reserved by NoorTech
      </p>
    </footer>
  );
}

// Final Page
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </>
  );
}
