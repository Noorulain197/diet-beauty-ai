import { Sparkles, Salad, Heart } from "lucide-react";

const features = [
  {
    icon: <Salad size={36} className="text-pink-500" />,
    title: "AI Diet Plans",
    desc: "Custom meal plans designed to fit your lifestyle and goals.",
  },
  {
    icon: <Sparkles size={36} className="text-purple-500" />,
    title: "Beauty Insights",
    desc: "Skin & beauty care tips powered by intelligent analysis.",
  },
  {
    icon: <Heart size={36} className="text-red-500" />,
    title: "Track Progress",
    desc: "Stay motivated by tracking your health & beauty journey.",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-8 py-20 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
      {features.map((f, i) => (
        <div key={i} className="bg-gray-900/60 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-pink-500/20 transition">
          {f.icon}
          <h3 className="mt-4 text-xl font-semibold">{f.title}</h3>
          <p className="mt-2 text-gray-400">{f.desc}</p>
        </div>
      ))}
    </section>
  )
}
