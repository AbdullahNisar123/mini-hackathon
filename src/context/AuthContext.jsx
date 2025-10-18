import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../config/firebase";
import Loader from "../components/common/Loader";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          setUser(currentUser);

          const ref = doc(db, "users", currentUser.uid);
          let snap = null;

          try {
            snap = await getDoc(ref);
          } catch (err) {
            console.warn("⚠️ Firestore offline, using basic profile instead");
          }

          if (snap?.exists()) {
            setProfile(snap.data());
          } else {
            setProfile({
              name: currentUser.displayName || "Unknown User",
              email: currentUser.email,
            });
          }
        } else {
          setUser(null);
          setProfile(null);
        }
      } catch (err) {
        console.error("Auth state error:", err);
      } finally {
        setChecking(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Register
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName: name });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name,
        email,
        createdAt: serverTimestamp(),
      });

      setUser(user);
      setProfile({ name, email });
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email, password) => {
    setLoading(true);
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      setUser(user);
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  if (checking) return <Loader text="Checking session..." />;
  if (loading) return <Loader text="Please wait..." />;

  return (
    <AuthContext.Provider value={{ user, profile, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
