import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiSearch, FiMapPin, FiCalendar, FiUsers, FiArrowRight, FiStar, FiShield, FiHome, FiSmile } from "react-icons/fi";
import { MdOutlineVerified } from "react-icons/md";
import PGCard from "../components/PGCard";
import { pgListings } from "../data/pgData";

const HomePage = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    location: "",
    checkIn: "",
    checkOut: "",
    gender: "",
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchData.location) params.set("city", searchData.location);
    if (searchData.gender) params.set("gender", searchData.gender);
    navigate(`/listings?${params.toString()}`);
  };

  const featured = pgListings.filter((p) => p.popular).slice(0, 4);

  const stats = [
    { value: "10,000+", label: "Happy Residents" },
    { value: "500+", label: "PG/Hostels Listed" },
    { value: "50+", label: "Cities Covered" },
    { value: "4.8★", label: "Average Rating" },
  ];

  const features = [
    { icon: FiShield, title: "Verified Properties", desc: "Every listing is physically verified by our team for quality and safety." },
    { icon: FiHome, title: "Best Prices", desc: "Transparent pricing with no hidden charges. Pay only what you see." },
    { icon: MdOutlineVerified, title: "Instant Booking", desc: "Book your room instantly with our seamless online booking system." },
    { icon: FiSmile, title: "24/7 Support", desc: "Our support team is always available to help you with any issues." },
  ];

  const cities = [
    { name: "Bangalore", count: 120, img: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&q=80" },
    { name: "Mumbai", count: 95, img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&q=80" },
    { name: "Delhi", count: 80, img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80" },
    { name: "Hyderabad", count: 65, img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-gradient min-h-[88vh] flex items-center relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-purple-200 text-sm mb-6 border border-white/20"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              500+ PGs & Hostels Available Now
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5"
            >
              Find Your Perfect
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">
                PG or Hostel
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-purple-200 text-lg max-w-2xl mx-auto"
            >
              Discover verified, affordable, and comfortable PGs and hostels for students and working professionals across India.
            </motion.p>
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-3 sm:p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Location */}
                <div className="relative">
                  <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" size={18} />
                  <input
                    type="text"
                    placeholder="Enter city or area"
                    value={searchData.location}
                    onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-300 border border-gray-100"
                  />
                </div>

                {/* Move-in */}
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" size={18} />
                  <input
                    type="date"
                    value={searchData.checkIn}
                    onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 border border-gray-100"
                  />
                </div>

                {/* Move-out */}
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" size={18} />
                  <input
                    type="date"
                    value={searchData.checkOut}
                    onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 border border-gray-100"
                  />
                </div>

                {/* Gender */}
                <div className="relative">
                  <FiUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" size={18} />
                  <select
                    value={searchData.gender}
                    onChange={(e) => setSearchData({ ...searchData, gender: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 border border-gray-100 appearance-none"
                  >
                    <option value="">Any Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Any">Co-ed</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleSearch}
                className="w-full mt-3 py-3.5 text-white font-semibold btn-primary rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <FiSearch size={18} />
                Search PG / Hostel
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center glass rounded-xl py-4 px-3">
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-purple-300 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Browse by City</h2>
              <p className="text-gray-500 mt-1">Find PGs in your preferred city</p>
            </div>
            <button
              onClick={() => navigate("/listings")}
              className="hidden sm:flex items-center gap-1.5 text-purple-600 font-medium hover:gap-3 transition-all"
            >
              View All <FiArrowRight />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {cities.map((city, i) => (
              <motion.button
                key={city.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/listings?city=${city.name}`)}
                className="relative overflow-hidden rounded-2xl h-40 group cursor-pointer"
              >
                <img src={city.img} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 text-left">
                  <div className="text-white font-bold text-lg">{city.name}</div>
                  <div className="text-gray-300 text-xs">{city.count}+ PGs</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Featured PG & Hostels</h2>
              <p className="text-gray-500 mt-1">Top-rated properties loved by residents</p>
            </div>
            <button
              onClick={() => navigate("/listings")}
              className="hidden sm:flex items-center gap-1.5 text-purple-600 font-medium hover:gap-3 transition-all"
            >
              View All <FiArrowRight />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((pg, i) => (
              <PGCard key={pg.id} pg={pg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why StayMate */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">Why Choose StayMate?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We make finding and booking your perfect PG or hostel simple, safe, and stress-free.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-4">
                  <f.icon className="text-purple-600" size={22} />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">What Residents Say</h2>
            <p className="text-gray-500">Real experiences from real people</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Rahul Verma", role: "Software Engineer", img: "https://i.pravatar.cc/60?img=3", text: "Found my perfect PG in Bangalore within 2 days. The booking process was super smooth and the property was exactly as shown!", rating: 5 },
              { name: "Priya Sharma", role: "MBA Student", img: "https://i.pravatar.cc/60?img=1", text: "StayMate made my relocation to Mumbai so easy. The verified listings gave me confidence and I got a great deal!", rating: 5 },
              { name: "Arjun Nair", role: "Data Analyst", img: "https://i.pravatar.cc/60?img=7", text: "Best platform for finding PGs. The filters are very helpful and the support team was responsive when I had questions.", rating: 4 },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <FiStar key={j} className="text-amber-400 fill-amber-400" size={16} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Find Your New Home?
            </h2>
            <p className="text-purple-200 mb-8">
              Join 10,000+ residents who found their perfect PG through StayMate.
            </p>
            <button
              onClick={() => navigate("/listings")}
              className="px-8 py-4 bg-white text-purple-700 font-bold rounded-xl hover:bg-purple-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 inline-flex items-center gap-2"
            >
              Explore PGs Now <FiArrowRight />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
