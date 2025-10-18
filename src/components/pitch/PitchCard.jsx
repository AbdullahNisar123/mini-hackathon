// src/components/pitch/PitchCard.jsx
import { Link } from "react-router-dom";

export default function PitchCard({ pitch }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{pitch.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{pitch.tagline}</p>
        </div>

        <div className="text-xs text-gray-400">{pitch.createdAt}</div>
      </div>

      <div className="mt-4 flex gap-2">
        <Link
          to="/create"
          state={{ editPitchId: pitch.id }}
          className="text-indigo-600 text-sm hover:underline"
        >
          Edit
        </Link>
        <button className="text-sm text-red-500">Delete</button>
        <button
          className="ml-auto border px-3 py-1 rounded text-sm"
          onClick={() => {
            // on real app open detail modal or page
            alert("Open pitch details (later)");
          }}
        >
          View
        </button>
      </div>
    </div>
  );
}
