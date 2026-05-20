import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMapPin, FiStar, FiWifi } from "react-icons/fi";
import { MdOutlineAcUnit, MdOutlineFoodBank, MdLocalLaundryService } from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";

const facilityIcons = {
  WiFi: <FiWifi size={13} />,
  AC: <MdOutlineAcUnit size={13} />,
  Food: <MdOutlineFoodBank size={13} />,
  Laundry: <MdLocalLaundryService size={13} />,
};

const PGCard = ({ pg, index = 0 }) => {
  const facilities = [
    pg.wifi && "WiFi",
    pg.ac && "AC",
    pg.food && "Food",
    pg.laundry && "Laundry",
  ].filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="card-hover"
    >
      <Link to={`/pg/${pg.id}`} className="block bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 group">
        {/* Image */}
        <div className="relative overflow-hidden h-48">
          <img
            src={pg.image}
            alt={pg.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
              pg.type === "PG" ? "bg-purple-600 text-white" : "bg-indigo-600 text-white"
            }`}>
              {pg.type}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
              pg.gender === "Female" ? "bg-pink-500 text-white" :
              pg.gender === "Male" ? "bg-blue-500 text-white" :
              "bg-green-500 text-white"
            }`}>
              {pg.gender === "Any" ? "Co-ed" : pg.gender}
            </span>
          </div>
          {pg.available <= 2 && (
            <div className="absolute bottom-3 left-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500 text-white">
                Only {pg.available} left!
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-semibold text-gray-800 text-base leading-tight group-hover:text-purple-600 transition-colors line-clamp-1">
              {pg.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <FiStar className="text-amber-400 fill-amber-400" size={14} />
              <span className="text-sm font-semibold text-gray-700">{pg.rating}</span>
              <span className="text-xs text-gray-400">({pg.reviews})</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-gray-500 mb-3">
            <FiMapPin size={13} className="text-purple-400 shrink-0" />
            <span className="text-xs">{pg.location}</span>
          </div>

          {/* Facilities */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {facilities.map((f) => (
              <span
                key={f}
                className="flex items-center gap-1 px-2 py-0.5 bg-purple-50 text-purple-600 rounded-full text-xs font-medium"
              >
                {facilityIcons[f]}
                {f}
              </span>
            ))}
          </div>

          {/* Room types */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {pg.roomTypes.map((r) => (
              <span key={r} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">
                {r} Sharing
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-baseline gap-0.5">
              <FaRupeeSign className="text-purple-600 text-sm" />
              <span className="text-xl font-bold text-gray-800">{pg.price.toLocaleString()}</span>
              <span className="text-xs text-gray-400">/month</span>
            </div>
            <span className="px-3 py-1.5 text-xs font-semibold text-white btn-primary rounded-lg">
              View Details
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PGCard;
