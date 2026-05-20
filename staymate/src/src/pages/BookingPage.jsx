import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { FiArrowLeft, FiUser, FiPhone, FiMail, FiCheck } from "react-icons/fi";
import { FaRupeeSign, FaCreditCard, FaMobileAlt, FaUniversity } from "react-icons/fa";
import { pgListings } from "../data/pgData";
import { useApp } from "../context/AppContext";
import toast from "react-hot-toast";

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addBooking, user } = useApp();
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);

  const pg = pgListings.find((p) => p.id === Number(id));
  const roomType = location.state?.roomType || pg?.roomTypes[0] || "Single";

  const roomPrices = { Single: pg?.price, Double: Math.round(pg?.price * 0.75), Triple: Math.round(pg?.price * 0.6) };
  const price = roomPrices[roomType] || pg?.price || 0;
  const securityDeposit = price * 2;
  const total = price + securityDeposit;

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user?.name || "", email: user?.email || "", phone: "", gender: "" }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const bookingId = "BK" + Math.random().toString(36).substr(2, 6).toUpperCase();
      const booking = {
        id: bookingId,
        pgId: pg.id,
        pgName: pg.name,
        location: pg.location,
        image: pg.image,
        roomType,
        checkIn: new Date().toISOString().split("T")[0],
        checkOut: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        price,
        status: "Active",
        bookingDate: new Date().toISOString().split("T")[0],
        paymentMethod,
        guestName: data.name,
        guestEmail: data.email,
        guestPhone: data.phone,
        guestGender: data.gender,
      };
      await addBooking(booking);
      setLoading(false);
      navigate(`/booking-confirmation/${bookingId}`, { state: { booking, pg } });
    } catch (err) {
      setLoading(false);
      toast.error("Booking failed. Please try again.");
    }
  };

  if (!pg) return null;

  const paymentOptions = [
    { id: "UPI", label: "UPI", icon: FaMobileAlt, desc: "Pay via GPay, PhonePe, Paytm" },
    { id: "Card", label: "Credit / Debit Card", icon: FaCreditCard, desc: "Visa, Mastercard, RuPay" },
    { id: "NetBanking", label: "Net Banking", icon: FaUniversity, desc: "All major banks supported" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 text-sm font-medium transition-colors">
          <FiArrowLeft size={18} /> Back
        </button>

        <h1 className="text-2xl font-bold text-gray-800 mb-6">Complete Your Booking</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2 space-y-5">
            {/* Guest Details */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-bold text-gray-800 mb-5 text-lg">Guest Details</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                    <div className="relative">
                      <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input {...register("name", { required: "Name is required" })}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Number *</label>
                    <div className="relative">
                      <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input {...register("phone", { required: "Phone is required", pattern: { value: /^[6-9]\d{9}$/, message: "Invalid phone number" } })}
                        placeholder="9876543210"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })}
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender *</label>
                    <select {...register("gender", { required: "Gender is required" })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
                  </div>
                </div>
              </form>
            </motion.div>

            {/* Payment Method */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-bold text-gray-800 mb-5 text-lg">Payment Method</h2>
              <div className="space-y-3">
                {paymentOptions.map((opt) => (
                  <label key={opt.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === opt.id ? "border-purple-500 bg-purple-50" : "border-gray-100 hover:border-purple-200"}`}>
                    <input type="radio" name="payment" value={opt.id} checked={paymentMethod === opt.id} onChange={() => setPaymentMethod(opt.id)} className="accent-purple-600" />
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === opt.id ? "bg-purple-600" : "bg-gray-100"}`}>
                      <opt.icon className={paymentMethod === opt.id ? "text-white" : "text-gray-500"} size={18} />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm">{opt.label}</div>
                      <div className="text-xs text-gray-400">{opt.desc}</div>
                    </div>
                    {paymentMethod === opt.id && <FiCheck className="ml-auto text-purple-600" size={18} />}
                  </label>
                ))}
              </div>

              {paymentMethod === "UPI" && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">UPI ID</label>
                  <input placeholder="yourname@upi" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                </div>
              )}
              {paymentMethod === "Card" && (
                <div className="mt-4 space-y-3">
                  <input placeholder="Card Number" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="MM / YY" className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                    <input placeholder="CVV" className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 sticky top-24">
              <h2 className="font-bold text-gray-800 mb-4 text-lg">Booking Summary</h2>

              <div className="flex gap-3 mb-5 p-3 bg-gray-50 rounded-xl">
                <img src={pg.image} alt={pg.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div>
                  <div className="font-semibold text-gray-800 text-sm leading-tight">{pg.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{pg.location}</div>
                  <div className="text-xs text-purple-600 font-medium mt-1">{roomType} Sharing</div>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                {[
                  { label: "Monthly Rent", value: `₹${price.toLocaleString()}` },
                  { label: "Security Deposit (2 months)", value: `₹${securityDeposit.toLocaleString()}` },
                  { label: "Booking Fee", value: "FREE" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className={`font-medium ${value === "FREE" ? "text-green-600" : "text-gray-800"}`}>{value}</span>
                  </div>
                ))}
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-bold text-gray-800">Total Due Now</span>
                  <div className="flex items-baseline gap-0.5">
                    <FaRupeeSign className="text-purple-600 text-sm" />
                    <span className="font-bold text-xl text-gray-800">{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmit(onSubmit)}
                disabled={loading}
                className="w-full py-3.5 text-white font-semibold btn-primary rounded-xl shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>Confirm Booking · ₹{total.toLocaleString()}</>
                )}
              </button>

              <p className="text-xs text-gray-400 text-center mt-3">
                By confirming, you agree to our Terms & Cancellation Policy
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
