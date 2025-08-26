import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-transparent backdrop-blur-md">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        Diet&BeautyAI
      </h1>
      <div className="space-x-6 hidden md:flex">
        <a href="#features" className="hover:text-pink-400">Features</a>
        <a href="#about" className="hover:text-pink-400">About</a>
        <a href="#contact" className="hover:text-pink-400">Contact</a>
      </div>
      <Link href="/get-started">
  <button className="px-6 py-3 bg-pink-600 text-white rounded-lg shadow-lg hover:bg-pink-700 transition">
    Get Started
  </button>
</Link>
    </nav>
  )
}
