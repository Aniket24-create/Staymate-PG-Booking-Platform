import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiSearch, FiMapPin } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import { listenToOwnerPGs, deletePG } from "../../firebase/db";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

const MyListingsPage = () => {
  const { user, isOwner, openAuth } = useApp();
  const navigate = useNavigate();
  const [pgs, setPgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    if (!user || !isOwner) { setLoading(false); return; }
    const unsub = listenToOwnerPGs(user.uid, (data) => {
      setPgs(data);
      setLoading(false);
    });
    return unsub;
  }, [user, isOwner]);

  const handleDelete = async (pgId, pgName) => {
    if (confirmDelete !== pgId) {
      setConfirmDelete(pgId);
      return;
    }
    setDeletingId(pgId);
    try {
      await deletePG(pgId);
      toast.success(`"${pgName}" deleted successfully`);
      setConfirmDelete(null);
    } catch {
      toast.error("Failed to delete listing");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = pgs.filter((pg) =>
    pg.pgName?.toLowerCase().includes(search.toLowerCase()) ||
    pg.location?.toLowerCase().includes(search.toLowerCase())
  );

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Listings</h1>
            <p className="text-gray-500 mt-1">{pgs.length} properties listed</p>
          </div>
          <button
            onClick={() => navigate("/add-pg")}
            className="flex items-center gap-2 px-5 py-2.5 text-white font-semibold btn-primary rounded-xl shadow-lg"
          >
            <FiPlus size={18} /> Add New PG
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search your listings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-sm"
          />
        </div>

        {/* Loading */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="skeleton h-44 w-full" />
                <div className="p-4 space-y-3">
                  <div className="skeleton h-5 w-3/4 rounded-lg" />
                  <div className="skeleton h-4 w-1/2 rounded-lg" />
                  <div className="skeleton h-8 w-full rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {search ? "No listings match your search" : "No listings yet"}
            </h3>
            <p className="text-gray-400 mb-6">
              {search ? "Try a different search term" : "Add your first PG to start getting bookings"}
            </p>
            {!search && (
              <button onClick={() => navigate("/add-pg")} className="px-6 py-3 btn-primary text-white font-semibold rounded-xl">
                Add Your First PG
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((pg, i) => (
                <motion.div
                  key={pg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={pg.images?.[0] || pg.image || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&q=80"}
                      alt={pg.pgName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="px-2 py-0.5 bg-purple-600 text-white text-xs font-semibold rounded-full">{pg.type || "PG"}</span>
                      <span className={`px-2 py-0.5 text-white text-xs font-semibold rounded-full ${
                        pg.gender === "Female" ? "bg-pink-500" : pg.gender === "Male" ? "bg-blue-500" : "bg-green-500"
                      }`}>{pg.gender === "Any" ? "Co-ed" : pg.gender}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 mb-1 truncate">{pg.pgName}</h3>
                    <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-3">
                      <FiMapPin size={12} className="text-purple-400 shrink-0" />
                      <span className="truncate">{pg.location}</span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-baseline gap-0.5">
                        <FaRupeeSign className="text-purple-600 text-xs" />
                        <span className="text-lg font-bold text-gray-800">{pg.rent?.toLocaleString()}</span>
                        <span className="text-xs text-gray-400">/mo</span>
                      </div>
                      <span className="text-xs text-gray-500">{pg.beds} beds</span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/pg/${pg.id}`)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-gray-50 text-gray-600 text-xs font-semibold rounded-xl hover:bg-gray-100 transition-colors border border-gray-200"
                      >
                        <FiEye size={13} /> View
                      </button>
                      <button
                        onClick={() => navigate(`/edit-pg/${pg.id}`)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-purple-50 text-purple-600 text-xs font-semibold rounded-xl hover:bg-purple-100 transition-colors border border-purple-200"
                      >
                        <FiEdit2 size={13} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(pg.id, pg.pgName)}
                        disabled={deletingId === pg.id}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-xl transition-colors border ${
                          confirmDelete === pg.id
                            ? "bg-red-500 text-white border-red-500"
                            : "bg-red-50 text-red-500 border-red-200 hover:bg-red-100"
                        }`}
                      >
                        {deletingId === pg.id ? (
                          <div className="w-3 h-3 border border-red-300 border-t-red-600 rounded-full animate-spin" />
                        ) : (
                          <><FiTrash2 size={13} /> {confirmDelete === pg.id ? "Sure?" : "Delete"}</>
                        )}
                      </button>
                    </div>
                    {confirmDelete === pg.id && (
                      <p className="text-xs text-red-500 text-center mt-2">Click Delete again to confirm</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListingsPage;
