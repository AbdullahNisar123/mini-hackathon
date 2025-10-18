import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, profile, logout } = useAuth();

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          Pitch<span className="text-gray-800">Craft</span>
        </Link>

        <div className="flex items-center gap-4 text-gray-700">
          {user ?(
              <>
            <span className="text-gray-700 font-medium">
                {profile?.name || user.displayName}
              </span>
              
            <Link to="/" className="hover:text-indigo-600">Home</Link>
            <Link to="/create" className="hover:text-indigo-600">Create</Link>
            <Link to="/dashboard" className="hover:text-indigo-600">Dashboard</Link>
            <button
                onClick={logout}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            {/* <Link
            to="/login"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Login
          </Link> */}


            </>
          ):(
           <>
              <Link to="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Login</Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
              >
                Register
              </Link>
            </>
          )}
          
        </div>
      </div>
    </nav>
  );
}

// export default function Navbar() {

//   return (
//     <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
//       <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
//         <a href="/" className="text-2xl font-bold text-indigo-600">
//           Pitch<span className="text-gray-800">Craft</span>
//         </a>

//         <div className="flex items-center gap-4">
//           {user ? (
//             <>
//               <span className="text-gray-700 font-medium">
//                 {profile?.name || user.displayName}
//               </span>
//               <button
//                 onClick={logout}
//                 className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <a href="/login" className="hover:text-indigo-600">Login</a>
//               <a
//                 href="/register"
//                 className="bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700"
//               >
//                 Register
//               </a>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }
