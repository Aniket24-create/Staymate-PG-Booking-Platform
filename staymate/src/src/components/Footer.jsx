import { Link } from "react-router-dom";
import { MdHotel } from "react-icons/md";
import { FiInstagram, FiTwitter, FiFacebook, FiLinkedin, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl btn-primary flex items-center justify-center">
                <MdHotel className="text-white text-xl" />
              </div>
              <span className="text-xl font-bold text-white">StayMate</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Find your perfect PG or Hostel with ease. Trusted by thousands of students and working professionals across India.
            </p>
            <div className="flex gap-3">
              {[FiInstagram, FiTwitter, FiFacebook, FiLinkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-purple-600 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", path: "/" },
                { label: "PG/Hostels", path: "/listings" },
                { label: "My Bookings", path: "/my-bookings" },
                { label: "About Us", path: "/about" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="text-white font-semibold mb-4">Popular Cities</h4>
            <ul className="space-y-2.5">
              {["Bangalore", "Mumbai", "Delhi", "Hyderabad", "Chennai", "Pune", "Noida"].map((city) => (
                <li key={city}>
                  <Link
                    to={`/listings?city=${city}`}
                    className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    PG in {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-purple-400 mt-0.5 shrink-0" size={15} />
                <span className="text-sm text-gray-400">123 Tech Park, Koramangala, Bangalore - 560034</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-purple-400 shrink-0" size={15} />
                <span className="text-sm text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-purple-400 shrink-0" size={15} />
                <span className="text-sm text-gray-400">hello@staymate.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500">© 2024 StayMate. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="text-sm text-gray-500 hover:text-purple-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-500 hover:text-purple-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-gray-500 hover:text-purple-400 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
