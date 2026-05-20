import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiPlus, FiHome, FiCalendar, FiTrendingUp, FiEye, FiCheck, FiX, FiClock } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import { listenToOwnerPGs, listenToOwnerBookings, updateBookingStatus } from "../../firebase/db";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

const statusColors = {
  Pending:   "bg-amber-100 text-amber-700",
  Active:    "bg-green-100 text-green-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Cancelled: "bg-red-100 text-red-600",
};

const OwnerDashboard = () => {
  const { user, isOwner, openAuth } = useApp();
  const navigate = useNavigate();
  const [pgs, setPgs] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !isOwner) return;
    setLoading(true);

    const unsubPGs = listenToOwnerPGs(user.uid, (data) => {
      setPgs(data);
      setLoading(false);
    });

    const unsubBookings = listenToOwnerBookings(user.uid, (data) => {
      setBookings(data);
    });

    return () => { unsubPGs(); unsubBookings(); };
  }, [user, isOwner]);

  const handleBookingAction = async (bookingId, status) => {
    try {
      await updateBookingStatus(bookingId, status);
      toast.success(`Booking ${status.toLowerCase()} successfully`);
    } catch {
      toast.error("Failed to update booking");
    }
  };

  // Guard: not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Login Required</h2>
          <p className="text-gray-500 mb-6">Please login as an Owner to access the dashboard.</p>
          <button onClick={() => openAuth("login")} className="px-8 py-3 btn-primary text-white font-semibold rounded-xl">
            Login Now
          </button>
        </div>
      </div>
    );
  }

  // Guard: not an owner
  if (!isOwner) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Owner Access Only</h2>
          <p className="text-gray-500 mb-6">This dashboard is only for PG Owners. Please sign up as an Owner.</p>
          <button onClick={() => navigate("/")} className="px-8 py-3 btn-primary text-white font-semibold rounded-xl">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const totalRevenue = bookings
    .filter((b) => b.status === "Active" || b.status === "Confirmed")
    .reduce((sum, b) => sum + (b.price || 0), 0);

  const stats = [
    { label: "Total Listings", value: pgs.length, icon: FiHome, color: "bg-purple-100 text-purple-600" },
    { label: "Total Bookings", value: bookings.length, icon: FiCalendar, color: "bg-blue-100 text-blue-600" },
    { label: "Pending Requests", value: bookings.filter((b) => b.status === "Pending").length, icon: FiClock, color: "bg-amber-100 text-amber-600" },
    { label: "Monthly Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: FiTrendingUp, color: "bg-green-100 text-green-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Owner Dashboard</h1>
            <p className="text-gray-500 mt-1">
              Welcome back, <span className="text-purple-600 font-medium">{user.displayName || user.email?.split("@")[0]}</span>
            </p>
          </div>
          <button
            onClick={() => navigate("/add-pg")}
            className="flex items-center gap-2 px-5 py-2.5 text-white font-semibold btn-primary rounded-xl shadow-lg"
          >
            <FiPlus size={18} />
            Add New PG
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <s.icon size={20} />
              </div>
              <div className="text-2xl font-bold text-gray-800">{s.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Listings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-800">My Listings</h2>
              <button onClick={() => navigate("/my-listings")} className="text-sm text-purple-600 hover:underline">
                View All
              </button>
            </div>

            {loading ? (
              <div className="p-8 text-center">
                <div className="w-8 h-8 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto" />
              </div>
            ) : pgs.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-4xl mb-3">🏠</div>
                <p className="text-gray-500 text-sm mb-4">No listings yet. Add your first PG!</p>
                <button onClick={() => navigate("/add-pg")} className="px-4 py-2 btn-primary text-white text-sm rounded-xl">
                  Add PG
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {pgs.slice(0, 4).map((pg) => (
                  <div key={pg.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors">
                    <img
                      src={pg.images?.[0] || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=100&q=80"}
                      alt={pg.pgName}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-800 text-sm truncate">{pg.pgName}</div>
                      <div className="text-xs text-gray-500 truncate">{pg.location}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <FaRupeeSign className="text-purple-600 text-xs" />
                        <span className="text-sm font-bold text-gray-700">{pg.rent?.toLocaleString()}/mo</span>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => navigate(`/pg/${pg.id}`)}
                        className="p-2 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors"
                      >
                        <FiEye size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Booking Requests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-800">Booking Requests</h2>
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-semibold">
                {bookings.filter((b) => b.status === "Pending").length} pending
              </span>
            </div>

            {bookings.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-4xl mb-3">📋</div>
                <p className="text-gray-500 text-sm">No booking requests yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
                {bookings.map((booking) => (
                  <div key={booking.id} className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="font-semibold text-gray-800 text-sm">{booking.guestName}</div>
                        <div className="text-xs text-gray-500">{booking.pgName} · {booking.roomType} Sharing</div>
                        <div className="text-xs text-gray-400 mt-0.5">
                          {booking.createdAt?.toDate?.()?.toLocaleDateString("en-IN") || "Recently"}
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold shrink-0 ${statusColors[booking.status] || "bg-gray-100 text-gray-600"}`}>
                        {booking.status}
                      </span>
                    </div>
                    {booking.status === "Pending" && (
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleBookingAction(booking.id, "Confirmed")}
                          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-green-50 text-green-700 text-xs font-semibold rounded-lg hover:bg-green-100 transition-colors border border-green-200"
                        >
                          <FiCheck size={13} /> Accept
                        </button>
                        <button
                          onClick={() => handleBookingAction(booking.id, "Cancelled")}
                          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-red-50 text-red-600 text-xs font-semibold rounded-lg hover:bg-red-100 transition-colors border border-red-200"
                        >
                          <FiX size={13} /> Decline
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
