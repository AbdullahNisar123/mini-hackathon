import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "../config/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import Loader from "../components/common/Loader";

export default function CreatePitch() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(API_KEY);

  const generatePitch = async () => {
    if (!title.trim() || !description.trim()) {
      setError("Please enter both title and description.");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

      const prompt = `
You are a startup pitch and landing page generator.
User input:
Title: ${title}
Description: ${description}

1️⃣ Generate a startup pitch in JSON format with these keys:
{
  "name": "Startup Name",
  "tagline": "Short tagline",
  "pitch": "One paragraph pitch",
  "audience": "Target audience description",
  "landing": "Full HTML landing page using TailwindCSS"
}

2️⃣ The "landing" key must contain a COMPLETE, responsive landing page with:
- <!DOCTYPE html>
- <html>, <head>, <body> sections
- TailwindCSS via CDN
- A navbar with the startup name
- A hero section with tagline, description, and CTA button
- 2–3 feature cards or sections
- A footer with © and contact info

Keep design modern and professional, suitable for a startup website.
Return only the JSON (no explanations).
`;


      const response = await model.generateContent(prompt);
      const text = response.response.text();
      const parsed = JSON.parse(text.match(/\{[\s\S]*\}/)[0]);

      const docRef = await addDoc(collection(db, "users", user.uid, "pitches"), {
        ...parsed,
        title,
        description,
        createdAt: serverTimestamp(),
      });

      setResult(parsed);
      setLoading(false);
      navigate(`/pitch-result/${docRef.id}`);
    } catch (err) {
      console.error(err);
      setError("Failed to generate pitch. Please check your API key or try again.");
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.text(`Startup Name: ${result.name}`, 10, 10);
    doc.text(`Tagline: ${result.tagline}`, 10, 20);
    doc.text(`Pitch: ${result.pitch}`, 10, 30);
    doc.text(`Audience: ${result.audience}`, 10, 50);
    doc.save(`${result.name}_pitch.pdf`);
  };

  if (loading) return <Loader text="Generating your startup pitch..." />;

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-6">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-3xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          🚀 PitchCraft Generator
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 mb-3 rounded-md border border-red-300">
            {error}
          </div>
        )}

        {!result ? (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-1">
                Startup Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter startup name"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-1">
                Short Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your idea..."
                className="w-full border rounded-lg px-3 py-2 h-28 resize-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              onClick={generatePitch}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              Generate Pitch
            </button>
          </>
        ) : (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-indigo-700">{result.name}</h3>
            <p className="italic text-gray-600">"{result.tagline}"</p>

            <div>
              <h4 className="font-semibold text-gray-800">Pitch</h4>
              <p className="text-gray-700">{result.pitch}</p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800">Target Audience</h4>
              <p className="text-gray-700">{result.audience}</p>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold text-gray-800 mb-2">
                Landing Page Code
              </h4>
              <pre className="bg-gray-900 text-green-300 p-4 rounded-lg overflow-auto text-sm">
                {result.landing}
              </pre>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(result.landing);
                  alert("Landing code copied!");
                }}
                className="mt-2 bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700"
              >
                Copy Landing Code
              </button>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(result, null, 2));
                  alert("Full pitch copied!");
                }}
                className="bg-indigo-600 text-white flex-1 py-2 rounded-lg hover:bg-indigo-700"
              >
                Copy Full Pitch
              </button>

              <button
                onClick={downloadPDF}
                className="bg-green-600 text-white flex-1 py-2 rounded-lg hover:bg-green-700"
              >
                Save as PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
