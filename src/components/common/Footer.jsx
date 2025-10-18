import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            Pitch<span className="text-gray-800">Craft</span>
          </Link>
          <p className="text-gray-600 mt-3 text-sm">
            Empowering entrepreneurs to create and share their startup pitches with ease and clarity.
          </p>
        </div>

        <div>
          <h3 className="text-gray-800 font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><Link to="/" className="hover:text-indigo-600">Home</Link></li>
            <li><Link to="/create" className="hover:text-indigo-600">Create Pitch</Link></li>
            <li><Link to="/dashboard" className="hover:text-indigo-600">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-gray-800 font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><Link to="/faq" className="hover:text-indigo-600">FAQs</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600">Contact Us</Link></li>
            <li><Link to="/terms" className="hover:text-indigo-600">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-gray-800 font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-gray-600 text-xl">
            <a href="#" className="hover:text-indigo-600"><FaFacebook /></a>
            <a href="#" className="hover:text-indigo-600"><FaTwitter /></a>
            <a href="#" className="hover:text-indigo-600"><FaLinkedin /></a>
            <a href="#" className="hover:text-indigo-600"><FaGithub /></a>
          </div>
        </div>
      </div>

      <div className="border-t text-center text-gray-500 text-sm py-4">
        © {new Date().getFullYear()} PitchCraft. All rights reserved.
      </div>
    </footer>
  );
}
