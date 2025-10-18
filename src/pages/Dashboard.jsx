import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
import { Link } from "react-router-dom";
import Loader from "../components/common/Loader";

export default function Dashboard() {
  const { user } = useAuth();
  const [pitches, setPitches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPitches = async () => {
      if (!user) return;
      try {
        const colRef = collection(db, "users", user.uid, "pitches");
        const snap = await getDocs(colRef);
        const list = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setPitches(list);
      } catch (err) {
        console.error("Error fetching pitches:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPitches();
  }, [user]);

  if (loading)
    return <Loader/>

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Your Pitches</h1>
          <Link
            to="/create"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            + Create New Pitch
          </Link>
        </div>

        {pitches.length === 0 ? (
          <div className="text-gray-500 text-center mt-10">
            No pitches yet. Start by creating one.
          </div>
        ) : (
          <div className="grid gap-4">
            {pitches.map((p) => (
              <div
                key={p.id}
                className="bg-white shadow-sm rounded-lg p-4 border hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{p.pitch}</p>
                <p className="text-xs text-gray-400 mt-2">
                  Created: {p.createdAt?.toDate?.().toLocaleString?.()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
