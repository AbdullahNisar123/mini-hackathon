import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../config/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Loader from "../../components/common/Loader";
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export default function CreatePitch() {
  const { user } = useAuth();
  const [idea, setIdea] = useState("");
  const [pitch, setPitch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

 const generatePitch = async () => {
  if (!idea.trim()) {
    setError("Please enter your product or idea.");
    return;
  }

  setError("");
  setLoading(true);
  setPitch("");

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: `Write a creative startup pitch for this idea: ${idea}` },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!aiText) throw new Error("No response from AI");

    setPitch(aiText);
  } catch (err) {
    console.error(err);
    setError("Failed to generate pitch. Try again.");
  } finally {
    setLoading(false);
  }
};


  const savePitch = async () => {
    if (!pitch) {
      setError("Generate a pitch before saving.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await addDoc(collection(db, "users", user.uid, "pitches"), {
        title: idea,
        pitch,
        createdAt: serverTimestamp(),
      });
      setSaved(true);
    } catch (err) {
      setError("Failed to save pitch. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader text="Processing..." />;

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-6">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          Create Your Pitch
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 mb-3 text-sm rounded-md border border-red-300">
            {error}
          </div>
        )}

        {saved && (
          <div className="bg-green-100 text-green-700 p-2 mb-3 text-sm rounded-md border border-green-300">
            Pitch saved successfully!
          </div>
        )}

        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe your idea or product..."
          className="w-full border rounded-lg px-3 py-2 mb-4 h-28 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={generatePitch}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition w-full"
        >
          Generate Pitch
        </button>

        {pitch && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Generated Pitch:</h3>
            <div className="bg-gray-100 rounded-lg p-4 text-gray-700 whitespace-pre-line">
              {pitch}
            </div>

            <button
              onClick={savePitch}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition mt-4 w-full"
            >
              Save Pitch
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
