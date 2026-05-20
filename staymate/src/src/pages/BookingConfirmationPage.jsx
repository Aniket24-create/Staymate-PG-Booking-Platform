import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheckCircle, FiCalendar, FiMapPin, FiDownload } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";

const BookingConfirmationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { booking, pg } = location.state || {};

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Booking Confirmed!</h2>
          <button onClick={() => navigate("/my-bookings")} className="px-6 py-2.5 btn-primary text-white rounded-xl">
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
            >
              <FiCheckCircle className="text-green-500" size={52} />
            </motion.div>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold text-gray-800 mb-2"
          >
            Booking Confirmed! 🎉
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-500"
          >
            Your room has been successfully booked. Check your email for details.
          </motion.p>
        </motion.div>

        {/* Booking Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
        >
          {/* Header */}
          <div className="hero-gradient p-5 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-purple-200 text-xs mb-1">Booking ID</div>
                <div className="text-xl font-bold tracking-wider">{booking.id}</div>
              </div>
              <div className="px-3 py-1.5 bg-green-400 text-white text-xs font-bold rounded-full">
                CONFIRMED
              </div>
            </div>
          </div>

          {/* PG Info */}
          <div className="p-5 border-b border-gray-100">
            <div className="flex gap-4">
              <img src={pg?.image || booking.image} alt={booking.pgName} className="w-20 h-20 rounded-xl object-cover shrink-0" />
              <div>
                <h3 className="font-bold text-gray-800 text-lg">{booking.pgName}</h3>
                <div className="flex items-center gap-1.5 text-gray-500 text-sm mt-1">
                  <FiMapPin size={14} className="text-purple-400" />
                  {booking.location}
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                  {booking.roomType} Sharing
                </div>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-5 grid grid-cols-2 gap-4 border-b border-gray-100">
            {[
              { label: "Check-in Date", value: new Date(booking.checkIn).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }), icon: FiCalendar },
              { label: "Check-out Date", value: new Date(booking.checkOut).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }), icon: FiCalendar },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-1">
                  <Icon size={12} />
                  {label}
                </div>
                <div className="font-semibold text-gray-800 text-sm">{value}</div>
              </div>
            ))}
          </div>

          {/* Payment Details */}
          <div className="p-5 border-b border-gray-100">
            <h4 className="font-semibold text-gray-700 mb-3 text-sm">Payment Details</h4>
            <div className="space-y-2">
              {[
                { label: "Monthly Rent", value: `₹${booking.price.toLocaleString()}` },
                { label: "Security Deposit", value: `₹${(booking.price * 2).toLocaleString()}` },
                { label: "Payment Method", value: booking.paymentMethod },
                { label: "Booking Date", value: new Date(booking.bookingDate).toLocaleDateString("en-IN") },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium text-gray-800">{value}</span>
                </div>
              ))}
              <div className="border-t border-gray-100 pt-2 flex justify-between">
                <span className="font-bold text-gray-800">Total Paid</span>
                <div className="flex items-baseline gap-0.5">
                  <FaRupeeSign className="text-purple-600 text-sm" />
                  <span className="font-bold text-lg text-gray-800">
                    {(booking.price * 3).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Guest */}
          <div className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-400 mb-0.5">Guest Name</div>
                <div className="font-semibold text-gray-800">{booking.guestName}</div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 text-purple-600 border border-purple-200 rounded-xl text-sm font-medium hover:bg-purple-50 transition-colors">
                <FiDownload size={15} />
                Download Receipt
              </button>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 mt-6"
        >
          <button
            onClick={() => navigate("/my-bookings")}
            className="flex-1 py-3.5 text-white font-semibold btn-primary rounded-xl shadow-lg"
          >
            View My Bookings
          </button>
          <button
            onClick={() => navigate("/")}
            className="flex-1 py-3.5 text-purple-600 font-semibold border border-purple-200 rounded-xl hover:bg-purple-50 transition-colors"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingConfirmationPage;
