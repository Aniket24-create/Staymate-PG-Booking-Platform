import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { FiArrowLeft, FiSave, FiCheck } from "react-icons/fi";
import { MdOutlineFoodBank, MdOutlineAcUnit, MdLocalLaundryService, MdLocalParking, MdSecurity, MdOutlineWifi } from "react-icons/md";
import { getPGById, updatePG } from "../../firebase/db";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

const FACILITIES = [
  { key: "wifi",     label: "WiFi",     icon: MdOutlineWifi },
  { key: "ac",       label: "AC",       icon: MdOutlineAcUnit },
  { key: "food",     label: "Food",     icon: MdOutlineFoodBank },
  { key: "laundry",  label: "Laundry",  icon: MdLocalLaundryService },
  { key: "parking",  label: "Parking",  icon: MdLocalParking },
  { key: "security", label: "Security", icon: MdSecurity },
];

const EditPGPage = () => {
  const { id } = useParams();
  const { user, isOwner } = useApp();
  const navigate = useNavigate();
  const [pg, setPg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedFacilities, setSelectedFacilities] = useState([]);
  const [imageUrls, setImageUrls] = useState([""]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchPG = async () => {
      const data = await getPGById(id);
      if (!data) { toast.error("PG not found"); navigate("/my-listings"); return; }
      if (data.ownerId !== user?.uid) { toast.error("Unauthorized"); navigate("/my-listings"); return; }

      setPg(data);
      reset({
        pgName: data.pgName,
        type: data.type,
        gender: data.gender,
        roomTypes: data.roomTypes?.[0] || "Single",
        beds: data.beds,
        location: data.location,
        city: data.city,
        rent: data.rent,
        contactNumber: data.ownerPhone,
        description: data.description,
      });

      const activeFacilities = FACILITIES.filter(({ key }) => data[key]).map(({ key }) => key);
      setSelectedFacilities(activeFacilities);
      setImageUrls(data.images?.length ? data.images : [""]);
      setLoading(false);
    };
    if (user) fetchPG();
  }, [id, user]);

  const toggleFacility = (key) => {
    setSelectedFacilities((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const validImages = imageUrls.filter((u) => u.trim() !== "");
      const facilitiesObj = {};
      FACILITIES.forEach(({ key }) => { facilitiesObj[key] = selectedFacilities.includes(key); });

      await updatePG(id, {
        pgName: data.pgName,
        type: data.type,
        gender: data.gender,
        roomTypes: [data.roomTypes],
        beds: Number(data.beds),
        available: Number(data.beds),
        location: data.location,
        city: data.city,
        rent: Number(data.rent),
        ownerPhone: data.contactNumber,
        description: data.description,
        images: validImages,
        image: validImages[0] || pg.image,
        ...facilitiesObj,
      });

      toast.success("PG updated successfully!");
      navigate("/my-listings");
    } catch {
      toast.error("Failed to update PG.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 text-sm font-medium">
          <FiArrowLeft size={18} /> Back
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Edit PG Listing</h1>
          <p className="text-gray-500 mt-1">Update the details for <span className="text-purple-600 font-medium">{pg?.pgName}</span></p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Basic Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-5">Basic Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">PG Name *</label>
                <input {...register("pgName", { required: true })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
                <select {...register("type")} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
                  <option value="PG">PG</option>
                  <option value="Hostel">Hostel</option>
                  <option value="Flat">Flat</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender</label>
                <select {...register("gender")} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
                  <option value="Any">Co-ed</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Room Type</label>
                <select {...register("roomTypes")} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
                  <option value="Single">Single</option>
                  <option value="Double">Double</option>
                  <option value="Triple">Triple</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Available Beds</label>
                <input type="number" {...register("beds", { required: true })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
              </div>
            </div>
          </motion.div>

          {/* Location & Price */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-5">Location & Pricing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Address *</label>
                <input {...register("location", { required: true })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
                <input {...register("city", { required: true })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Monthly Rent (₹) *</label>
                <input type="number" {...register("rent", { required: true })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Number</label>
                <input {...register("contactNumber")} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
              </div>
            </div>
          </motion.div>

          {/* Facilities */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-4">Facilities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {FACILITIES.map(({ key, label, icon: Icon }) => (
                <button key={key} type="button" onClick={() => toggleFacility(key)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all ${
                    selectedFacilities.includes(key) ? "border-purple-500 bg-purple-50 text-purple-700" : "border-gray-200 text-gray-500 hover:border-purple-200"
                  }`}>
                  <Icon size={18} />
                  <span className="text-sm font-medium">{label}</span>
                  {selectedFacilities.includes(key) && <FiCheck size={14} className="ml-auto" />}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Images */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-4">Images</h2>
            <div className="space-y-3">
              {imageUrls.map((url, i) => (
                <div key={i} className="flex gap-2">
                  <input value={url} onChange={(e) => { const u = [...imageUrls]; u[i] = e.target.value; setImageUrls(u); }}
                    placeholder="Image URL" className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  {imageUrls.length > 1 && (
                    <button type="button" onClick={() => setImageUrls((p) => p.filter((_, idx) => idx !== i))} className="p-2.5 text-red-400 hover:bg-red-50 rounded-xl border border-red-200">✕</button>
                  )}
                </div>
              ))}
              {imageUrls.length < 4 && (
                <button type="button" onClick={() => setImageUrls((p) => [...p, ""])} className="text-sm text-purple-600 hover:underline font-medium">+ Add image</button>
              )}
            </div>
          </motion.div>

          {/* Description */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-800 mb-4">Description</h2>
            <textarea {...register("description")} rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none" />
          </motion.div>

          <button type="submit" disabled={saving}
            className="w-full py-4 text-white font-bold btn-primary rounded-xl shadow-lg disabled:opacity-70 flex items-center justify-center gap-2">
            {saving ? (
              <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
            ) : (
              <><FiSave size={18} />Save Changes</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditPGPage;
