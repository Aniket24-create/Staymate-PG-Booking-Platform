import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiX, FiSliders, FiSearch } from "react-icons/fi";
import PGCard from "../components/PGCard";
import SkeletonCard from "../components/SkeletonCard";
import { pgListings } from "../data/pgData";

const ListingsPage = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("city") || "");
  const [filters, setFilters] = useState({
    gender: searchParams.get("gender") || "",
    minPrice: 0,
    maxPrice: 20000,
    food: false,
    wifi: false,
    ac: false,
    laundry: false,
    roomTypes: [],
  });
  const [sortBy, setSortBy] = useState("popular");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const toggleRoomType = (type) => {
    setFilters((prev) => ({
      ...prev,
      roomTypes: prev.roomTypes.includes(type)
        ? prev.roomTypes.filter((t) => t !== type)
        : [...prev.roomTypes, type],
    }));
  };

  const filtered = useMemo(() => {
    let result = pgListings.filter((pg) => {
      if (searchQuery && !pg.location.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !pg.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !pg.city.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filters.gender && pg.gender !== filters.gender && pg.gender !== "Any") return false;
      if (pg.price < filters.minPrice || pg.price > filters.maxPrice) return false;
      if (filters.food && !pg.food) return false;
      if (filters.wifi && !pg.wifi) return false;
      if (filters.ac && !pg.ac) return false;
      if (filters.laundry && !pg.laundry) return false;
      if (filters.roomTypes.length > 0 && !filters.roomTypes.some((t) => pg.roomTypes.includes(t))) return false;
      return true;
    });

    if (sortBy === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    else result = [...result].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));

    return result;
  }, [searchQuery, filters, sortBy]);

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
        <div className="space-y-2">
          <input
            type="range"
            min={3000}
            max={20000}
            step={500}
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-full accent-purple-600"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>₹{filters.minPrice.toLocaleString()}</span>
            <span>₹{filters.maxPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Gender</h3>
        <div className="space-y-2">
          {["", "Male", "Female", "Any"].map((g) => (
            <label key={g} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                value={g}
                checked={filters.gender === g}
                onChange={() => setFilters({ ...filters, gender: g })}
                className="accent-purple-600"
              />
              <span className="text-sm text-gray-600">{g || "All"}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Amenities</h3>
        <div className="space-y-2">
          {[
            { key: "food", label: "Food Included" },
            { key: "wifi", label: "WiFi" },
            { key: "ac", label: "Air Conditioning" },
            { key: "laundry", label: "Laundry" },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters[key]}
                onChange={() => setFilters({ ...filters, [key]: !filters[key] })}
                className="accent-purple-600 w-4 h-4"
              />
              <span className="text-sm text-gray-600">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Room Type</h3>
        <div className="flex flex-wrap gap-2">
          {["Single", "Double", "Triple"].map((type) => (
            <button
              key={type}
              onClick={() => toggleRoomType(type)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                filters.roomTypes.includes(type)
                  ? "bg-purple-600 text-white border-purple-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-purple-300"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => setFilters({ gender: "", minPrice: 0, maxPrice: 20000, food: false, wifi: false, ac: false, laundry: false, roomTypes: [] })}
        className="w-full py-2.5 text-sm text-purple-600 border border-purple-200 rounded-xl hover:bg-purple-50 transition-colors font-medium"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-72">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search by city or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-purple-50 text-purple-600 rounded-xl text-sm font-medium border border-purple-200"
              >
                <FiSliders size={16} />
                Filters
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 hidden sm:block">
                {loading ? "Loading..." : `${filtered.length} properties found`}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 sticky top-36">
              <div className="flex items-center gap-2 mb-5">
                <FiFilter className="text-purple-600" />
                <h2 className="font-semibold text-gray-800">Filters</h2>
              </div>
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 lg:hidden"
              >
                <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 25 }}
                  className="absolute left-0 top-0 bottom-0 w-80 bg-white p-5 overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-semibold text-gray-800">Filters</h2>
                    <button onClick={() => setShowFilters(false)} className="p-1.5 rounded-lg hover:bg-gray-100">
                      <FiX size={20} />
                    </button>
                  </div>
                  <FilterSidebar />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Listings Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No properties found</h3>
                <p className="text-gray-500">Try adjusting your filters or search query</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((pg, i) => (
                  <PGCard key={pg.id} pg={pg} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingsPage;
