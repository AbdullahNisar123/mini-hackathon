import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { useAuth } from "../context/AuthContext";
import { jsPDF } from "jspdf";
import Loader from "../components/common/Loader";

export default function PitchResult() {
  const { id } = useParams();
  const { user } = useAuth();
  const [pitch, setPitch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPitch = async () => {
      try {
        const ref = doc(db, "users", user.uid, "pitches", id);
        const snap = await getDoc(ref);
        if (snap.exists()) setPitch(snap.data());
        else setError("Pitch not found.");
      } catch (err) {
        setError("Failed to load pitch.");
      } finally {
        setLoading(false);
      }
    };
    fetchPitch();
  }, [id, user]);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text(`Startup Name: ${pitch.name}`, 10, 10);
    doc.text(`Tagline: ${pitch.tagline}`, 10, 20);
    doc.text(`Pitch: ${pitch.pitch}`, 10, 30);
    doc.text(`Audience: ${pitch.audience}`, 10, 50);
    doc.save(`${pitch.name}_pitch.pdf`);
  };

  const copyLandingCode = () => {
    navigator.clipboard.writeText(pitch.landing);
    alert("Landing page code copied!");
  };

  if (loading) return <Loader text="Loading your pitch..." />;
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-6">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          {pitch.name}
        </h2>
        <p className="italic text-gray-600 text-center mb-6">
          "{pitch.tagline}"
        </p>

        <div className="space-y-4 mb-8">
          <div>
            <h4 className="font-semibold text-gray-800">Pitch</h4>
            <p className="text-gray-700">{pitch.pitch}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800">Target Audience</h4>
            <p className="text-gray-700">{pitch.audience}</p>
          </div>
        </div>

        {/* 🖥️ Live Landing Page Preview */}
        <div className="mt-6 border rounded-lg overflow-hidden shadow-inner bg-gray-100">
          <h4 className="bg-gray-800 text-white px-4 py-2 text-sm font-semibold">
            Landing Page Preview
          </h4>
          <iframe
            title="Landing Preview"
            srcDoc={pitch.landing}
            className="w-full h-[700px] border-0 rounded-lg"
          ></iframe>
        </div>
        <button
          onClick={() => {
            const newWindow = window.open();
            newWindow.document.write(pitch.landing);
            newWindow.document.close();
          }}
          className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
        >
          Open Full Page
        </button>

        {/* Copy Button */}
        

        {/* Bottom Actions */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={copyLandingCode}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Copy Landing Page Code
          </button>

          <button
            onClick={downloadPDF}
            className="bg-green-600 text-white flex-1 py-2 rounded-lg hover:bg-green-700"
          >
            Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}
