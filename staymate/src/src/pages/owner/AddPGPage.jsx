import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  FiArrowLeft, FiHome, FiMapPin, FiPhone, FiDollarSign,
  FiUsers, FiImage, FiCheck
} from "react-icons/fi";
import { MdOutlineFoodBank, MdOutlineAcUnit, MdLocalLaundryService, MdLocalParking, MdSecurity, MdOutlineWifi } from "react-icons/md";
import { addPG } from "../../firebase/db";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

const FACILITIES = [
  { key: "wifi",     label: "WiFi",      icon: MdOutlineWifi },
  { key: "ac",       label: "AC",        icon: MdOutlineAcUnit },
  { key: "food",     label: "Food",      icon: MdOutlineFoodBank },
  { key: "laundry",  label: "Laundry",   icon: MdLocalLaundryService },
  { key: "parking",  label: "Parking",   icon: MdLocalParking },
  { key: "security", label: "Security",  icon: MdSecurity },
];

const AddPGPage = () => {
  const { user, isOwner, openAuth } = useApp();
  const navigate = useNavigate();
  const [selectedFacilities, setSelectedFacilities] = useState([]);
  const [imageUrls, setImageUrls] = useState([""]);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const toggleFacility = (key) => {
    setSelectedFacilities((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const addImageField = () => setImageUrls((prev) => [...prev, ""]);
  const updateImageUrl = (i, val) => {
    const updated = [...imageUrls];
    updated[i] = val;
    setImageUrls(updated);
  };
  const removeImageField = (i) => setImageUrls((prev) => prev.filter((_, idx) => idx !== i));

  const onSubmit = async (data) => {
    if (!user || !isOwner) { toast.error("Owner access required"); return; }

    const validImages = imageUrls.filter((u) => u.trim() !== "");
    if (validImages.length === 0) {
      toast.error("Please add at least one image URL");
      return;
    }

    setLoading(true);
    try {
      const facilitiesObj = {};
      FACILITIES.forEach(({ key }) => {
        facilitiesObj[key] = selectedFacilities.includes(key);
      });

      const pgData = {
        ownerId: user.uid,
        ownerName: user.displayName || user.email?.split("@")[0],
        ownerEmail: user.email,
        ownerPhone: data.contactNumber,
        pgName: data.pgName,
        location: data.location,
        city: data.city,
        rent: Number(data.rent),
        beds: Number(data.beds),
        description: data.description,
        gender: data.gender,
        roomTypes: data.roomTypes ? [data.roomTypes] : ["Single"],
        type: data.type || "PG",
        images: validImages,
        image: validImages[0],
        ...facilitiesObj,
        rating: 0,
        reviews: 0,
        available: Number(data.beds),
        popular: false,
      };

      const pgId = await addPG(pgData);
      toast.success("PG listed successfully! 🎉");
      navigate(`/pg/${pgId}`);
    } catch (err) {
      toast.error("Failed to add PG. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Login Required</h2>
          <button onClick={() => openAuth("login")} className="px-6 py-2.5 btn-primary text-white rounded-xl">Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 text-sm font-medium transition-colors">
          <FiArrowLeft size={18} /> Back
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Add New PG / Hostel</h1>
          <p className="text-gray-500 mt-1">Fill in the details to list your property on StayMate</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Basic Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-5 flex items-center gap-2">
              <FiHome className="text-purple-600" /> Basic Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">PG / Hostel Name *</label>
                <input
                  {...register("pgName", { required: "PG name is required" })}
                  placeholder="e.g. Sunrise PG for Girls"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                {errors.pgName && <p className="text-red-500 text-xs mt-1">{errors.pgName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Type *</label>
                <select {...register("type")} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
                  <option value="PG">PG</option>
                  <option value="Hostel">Hostel</option>
                  <option value="Flat">Flat / Apartment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender Preference *</label>
                <select {...register("gender", { required: true })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
                  <option value="Any">Co-ed (Any)</option>
                  <option value="Male">Male Only</option>
                  <option value="Female">Female Only</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Room Type *</label>
                <select {...register("roomTypes")} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
                  <option value="Single">Single Sharing</option>
                  <option value="Double">Double Sharing</option>
                  <option value="Triple">Triple Sharing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Available Beds *</label>
                <input
                  type="number"
                  {...register("beds", { required: "Required", min: { value: 1, message: "Min 1" } })}
                  placeholder="e.g. 5"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                {errors.beds && <p className="text-red-500 text-xs mt-1">{errors.beds.message}</p>}
              </div>
            </div>
          </motion.div>

          {/* Location & Price */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-5 flex items-center gap-2">
              <FiMapPin className="text-purple-600" /> Location & Pricing
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Address *</label>
                <input
                  {...register("location", { required: "Location is required" })}
                  placeholder="e.g. Koramangala 5th Block, Bangalore"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
                <input
                  {...register("city", { required: "City is required" })}
                  placeholder="e.g. Bangalore"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Monthly Rent (₹) *</label>
                <div className="relative">
                  <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="number"
                    {...register("rent", { required: "Rent is required", min: { value: 1000, message: "Min ₹1000" } })}
                    placeholder="e.g. 8500"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>
                {errors.rent && <p className="text-red-500 text-xs mt-1">{errors.rent.message}</p>}
              </div>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-5 flex items-center gap-2">
              <FiPhone className="text-purple-600" /> Contact Details
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Number *</label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  {...register("contactNumber", { required: "Contact number is required", pattern: { value: /^[6-9]\d{9}$/, message: "Invalid number" } })}
                  placeholder="9876543210"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
              {errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber.message}</p>}
            </div>
          </motion.div>

          {/* Facilities */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-5 flex items-center gap-2">
              <FiCheck className="text-purple-600" /> Facilities Available
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {FACILITIES.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleFacility(key)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all ${
                    selectedFacilities.includes(key)
                      ? "border-purple-500 bg-purple-50 text-purple-700"
                      : "border-gray-200 text-gray-500 hover:border-purple-200"
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{label}</span>
                  {selectedFacilities.includes(key) && <FiCheck size={14} className="ml-auto text-purple-600" />}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Images */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
              <FiImage className="text-purple-600" /> Property Images
            </h2>
            <p className="text-xs text-gray-400 mb-4">Paste image URLs (from Unsplash, Google Drive, etc.)</p>
            <div className="space-y-3">
              {imageUrls.map((url, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    value={url}
                    onChange={(e) => updateImageUrl(i, e.target.value)}
                    placeholder={`Image URL ${i + 1} (e.g. https://images.unsplash.com/...)`}
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                  {imageUrls.length > 1 && (
                    <button type="button" onClick={() => removeImageField(i)} className="p-2.5 text-red-400 hover:bg-red-50 rounded-xl border border-red-200 transition-colors">
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {imageUrls.length < 4 && (
                <button type="button" onClick={addImageField} className="text-sm text-purple-600 hover:underline font-medium">
                  + Add another image
                </button>
              )}
            </div>
            {/* Preview */}
            {imageUrls.some((u) => u.trim()) && (
              <div className="flex gap-2 mt-4 flex-wrap">
                {imageUrls.filter((u) => u.trim()).map((url, i) => (
                  <img key={i} src={url} alt="" className="w-20 h-20 rounded-xl object-cover border border-gray-200" onError={(e) => e.target.style.display = "none"} />
                ))}
              </div>
            )}
          </motion.div>

          {/* Description */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-4">Description</h2>
            <textarea
              {...register("description", { required: "Description is required" })}
              rows={4}
              placeholder="Describe your PG — location advantages, nearby landmarks, rules, etc."
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
          </motion.div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 text-white font-bold btn-primary rounded-xl shadow-lg text-base disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Publishing Listing...</>
            ) : (
              "🚀 Publish PG Listing"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPGPage;
