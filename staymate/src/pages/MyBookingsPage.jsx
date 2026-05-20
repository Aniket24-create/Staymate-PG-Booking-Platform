import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiMapPin, FiCalendar, FiAlertCircle, FiCheckCircle, FiXCircle } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import toast from "react-hot-toast";

const statusConfig = {
  Active: { color: "bg-green-100 text-green-700", icon: FiCheckCircle },
  Cancelled: { color: "bg-red-100 text-red-600", icon: FiXCircle },
  Pending: { color: "bg-amber-100 text-amber-700", icon: FiAlertCircle },
};

const MyBookingsPage = () => {
  const { bookings, cancelBooking, user, openAuth } = useApp();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Login Required</h2>
          <p className="text-gray-500 mb-6">Please login to view your bookings.</p>
          <button onClick={() => openAuth("login")} className="px-8 py-3 btn-primary text-white font-semibold rounded-xl shadow-lg">
            Login Now
          </button>
        </div>
      </div>
    );
  }

  const handleCancel = (id) => {
    cancelBooking(id);
    toast.success("Booking cancelled successfully");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">My Bookings</h1>
          <p className="text-gray-500 mt-1">Manage all your PG and hostel bookings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Bookings", value: bookings.length, color: "text-purple-600" },
            { label: "Active", value: bookings.filter((b) => b.status === "Active").length, color: "text-green-600" },
            { label: "Cancelled", value: bookings.filter((b) => b.status === "Cancelled").length, color: "text-red-500" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
              <div className={`text-2xl font-bold ${color}`}>{value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No bookings yet</h3>
            <p className="text-gray-400 mb-6">Start exploring PGs and hostels near you</p>
            <button onClick={() => navigate("/listings")} className="px-6 py-3 btn-primary text-white font-semibold rounded-xl">
              Browse PGs
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {bookings.map((booking, i) => {
                const { color, icon: StatusIcon } = statusConfig[booking.status] || statusConfig.Pending;
                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.07 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* Image */}
                      <div className="sm:w-44 h-40 sm:h-auto shrink-0">
                        <img src={booking.image} alt={booking.pgName} className="w-full h-full object-cover" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                          <div>
                            <h3 className="font-bold text-gray-800 text-lg">{booking.pgName}</h3>
                            <div className="flex items-center gap-1.5 text-gray-500 text-sm mt-0.5">
                              <FiMapPin size={13} className="text-purple-400" />
                              {booking.location}
                            </div>
                          </div>
                          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${color}`}>
                            <StatusIcon size={13} />
                            {booking.status}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                          {[
                            { label: "Booking ID", value: booking.id },
                            { label: "Room Type", value: `${booking.roomType} Sharing` },
                            { label: "Check-in", value: new Date(booking.checkIn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) },
                            { label: "Check-out", value: new Date(booking.checkOut).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) },
                          ].map(({ label, value }) => (
                            <div key={label} className="bg-gray-50 rounded-xl p-2.5">
                              <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                              <div className="text-sm font-semibold text-gray-700">{value}</div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
                          <div className="flex items-baseline gap-0.5">
                            <FaRupeeSign className="text-purple-600 text-sm" />
                            <span className="text-xl font-bold text-gray-800">{booking.price.toLocaleString()}</span>
                            <span className="text-xs text-gray-400">/month</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => navigate(`/pg/${booking.pgId}`)}
                              className="px-4 py-2 text-sm font-medium text-purple-600 border border-purple-200 rounded-xl hover:bg-purple-50 transition-colors"
                            >
                              View PG
                            </button>
                            {booking.status === "Active" && (
                              <button
                                onClick={() => handleCancel(booking.id)}
                                className="px-4 py-2 text-sm font-medium text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition-colors"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookingsPage;
