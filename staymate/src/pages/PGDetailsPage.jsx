import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiMapPin, FiStar, FiWifi, FiArrowLeft, FiShare2, FiHeart,
  FiCheck, FiUsers, FiPhone
} from "react-icons/fi";
import {
  MdOutlineAcUnit, MdOutlineFoodBank, MdLocalLaundryService,
  MdLocalParking, MdSecurity
} from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";
import { pgListings, reviews } from "../data/pgData";
import { useApp } from "../context/AppContext";

const PGDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { openAuth, user } = useApp();
  const [activeImg, setActiveImg] = useState(0);
  const [liked, setLiked] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const pg = pgListings.find((p) => p.id === Number(id));
  if (!pg) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">🏠</div>
        <h2 className="text-2xl font-bold text-gray-700">Property not found</h2>
        <button onClick={() => navigate("/listings")} className="mt-4 px-6 py-2.5 btn-primary text-white rounded-xl">
          Browse Listings
        </button>
      </div>
    </div>
  );

  const pgReviews = reviews.filter((r) => r.pgId === pg.id);

  const amenities = [
    { icon: FiWifi, label: "High-Speed WiFi", available: pg.wifi },
    { icon: MdOutlineAcUnit, label: "Air Conditioning", available: pg.ac },
    { icon: MdOutlineFoodBank, label: "Meals Included", available: pg.food },
    { icon: MdLocalLaundryService, label: "Laundry Service", available: pg.laundry },
    { icon: MdLocalParking, label: "Parking", available: pg.parking },
    { icon: MdSecurity, label: "24/7 Security", available: true },
    { icon: FiUsers, label: "Common Area", available: true },
    { icon: FiPhone, label: "Warden Support", available: true },
  ];

  const roomPrices = {
    Single: pg.price,
    Double: Math.round(pg.price * 0.75),
    Triple: Math.round(pg.price * 0.6),
  };

  const handleBookNow = () => {
    if (!user) {
      openAuth("login");
      return;
    }
    navigate(`/booking/${pg.id}`, { state: { roomType: selectedRoom || pg.roomTypes[0] } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors text-sm font-medium"
          >
            <FiArrowLeft size={18} />
            Back to Listings
          </button>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
              <FiShare2 size={18} />
            </button>
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-lg transition-colors ${liked ? "text-red-500 bg-red-50" : "text-gray-500 hover:bg-gray-100"}`}
            >
              <FiHeart size={18} className={liked ? "fill-red-500" : ""} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="space-y-3">
              <motion.div
                key={activeImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-2xl overflow-hidden h-72 sm:h-96"
              >
                <img
                  src={pg.images[activeImg]}
                  alt={pg.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="grid grid-cols-4 gap-2">
                {pg.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`rounded-xl overflow-hidden h-20 border-2 transition-all ${
                      activeImg === i ? "border-purple-500 shadow-md" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Title & Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      pg.type === "PG" ? "bg-purple-100 text-purple-700" : "bg-indigo-100 text-indigo-700"
                    }`}>{pg.type}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      pg.gender === "Female" ? "bg-pink-100 text-pink-700" :
                      pg.gender === "Male" ? "bg-blue-100 text-blue-700" :
                      "bg-green-100 text-green-700"
                    }`}>{pg.gender === "Any" ? "Co-ed" : pg.gender}</span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-800">{pg.name}</h1>
                  <div className="flex items-center gap-1.5 text-gray-500 mt-1">
                    <FiMapPin size={15} className="text-purple-400" />
                    <span className="text-sm">{pg.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-amber-50 px-3 py-2 rounded-xl">
                  <FiStar className="text-amber-400 fill-amber-400" size={18} />
                  <span className="font-bold text-gray-800">{pg.rating}</span>
                  <span className="text-gray-400 text-sm">({pg.reviews} reviews)</span>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{pg.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {amenities.map(({ icon: Icon, label, available }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border ${
                      available
                        ? "bg-purple-50 border-purple-100 text-purple-700"
                        : "bg-gray-50 border-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-xs font-medium">{label}</span>
                    {available && <FiCheck size={14} className="ml-auto text-green-500" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Room Types */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Available Room Types</h2>
              <div className="space-y-3">
                {pg.roomTypes.map((type) => (
                  <div
                    key={type}
                    onClick={() => setSelectedRoom(type)}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedRoom === type
                        ? "border-purple-500 bg-purple-50"
                        : "border-gray-100 hover:border-purple-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        selectedRoom === type ? "bg-purple-600" : "bg-gray-100"
                      }`}>
                        <FiUsers className={selectedRoom === type ? "text-white" : "text-gray-500"} size={18} />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">{type} Sharing</div>
                        <div className="text-xs text-gray-500">
                          {type === "Single" ? "Private room" : type === "Double" ? "2 persons" : "3 persons"}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-baseline gap-0.5">
                        <FaRupeeSign className="text-purple-600 text-sm" />
                        <span className="text-xl font-bold text-gray-800">{roomPrices[type].toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-400">/month</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Reviews
                <span className="ml-2 text-sm font-normal text-gray-400">({pgReviews.length} reviews)</span>
              </h2>
              {pgReviews.length > 0 ? (
                <div className="space-y-4">
                  {pgReviews.map((review) => (
                    <div key={review.id} className="pb-4 border-b border-gray-100 last:border-0">
                      <div className="flex items-start gap-3">
                        <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-800 text-sm">{review.name}</span>
                            <span className="text-xs text-gray-400">{review.date}</span>
                          </div>
                          <div className="flex gap-0.5 my-1">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <FiStar key={i} className="text-amber-400 fill-amber-400" size={13} />
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 sticky top-36">
              <div className="flex items-baseline gap-1 mb-1">
                <FaRupeeSign className="text-purple-600 text-lg" />
                <span className="text-3xl font-bold text-gray-800">
                  {selectedRoom ? roomPrices[selectedRoom].toLocaleString() : pg.price.toLocaleString()}
                </span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <div className="flex items-center gap-1 mb-5">
                <FiStar className="text-amber-400 fill-amber-400" size={14} />
                <span className="text-sm font-semibold">{pg.rating}</span>
                <span className="text-gray-400 text-sm">· {pg.reviews} reviews</span>
              </div>

              <div className="space-y-3 mb-5">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <div className="text-xs text-gray-500 mb-1">Selected Room</div>
                  <div className="font-semibold text-gray-800">
                    {selectedRoom ? `${selectedRoom} Sharing` : "Select a room type above"}
                  </div>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <div className="text-xs text-gray-500 mb-1">Availability</div>
                  <div className={`font-semibold ${pg.available <= 2 ? "text-red-500" : "text-green-600"}`}>
                    {pg.available} rooms available
                  </div>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full py-3.5 text-white font-semibold btn-primary rounded-xl shadow-lg mb-3"
              >
                Book Now
              </button>
              <button className="w-full py-3 text-purple-600 font-medium border border-purple-200 rounded-xl hover:bg-purple-50 transition-colors text-sm">
                Schedule a Visit
              </button>

              <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                {[
                  "Free cancellation within 24 hours",
                  "No booking fees",
                  "Instant confirmation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-gray-500">
                    <FiCheck className="text-green-500 shrink-0" size={14} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PGDetailsPage;
