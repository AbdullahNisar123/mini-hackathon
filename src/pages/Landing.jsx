import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center py-20 px-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 leading-tight">
          Tumhara <span className="text-indigo-600">AI Startup Partner</span>
        </h1>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          PitchCraft helps you generate <strong>startup name, tagline, and full pitch</strong> instantly in English + Roman Urdu.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/create"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
          >
            Start Creating
          </Link>
          <Link
            to="/login"
            className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50"
          >
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 pb-20">
        {[
          { title: "AI Pitch Generator", desc: "Write one idea — get full startup name, tagline, and pitch." },
          { title: "Save Your Pitches", desc: "All generated ideas stored securely in your dashboard." },
          { title: "Bilingual Output", desc: "English + Roman Urdu support for local founders." },
        ].map((f, i) => (
          <div
            key={i}
            className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-indigo-600 mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
