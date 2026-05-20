import { motion } from "framer-motion";
import { FiTarget, FiHeart, FiUsers, FiAward } from "react-icons/fi";

const AboutPage = () => {

  const values = [
    { icon: FiTarget, title: "Our Mission", desc: "To make finding and booking quality PG accommodation simple, transparent, and stress-free for every student and professional in India." },
    { icon: FiHeart, title: "Our Vision", desc: "A world where everyone can find a safe, comfortable, and affordable home away from home, no matter where they move." },
    { icon: FiUsers, title: "Community First", desc: "We build communities, not just listings. Every StayMate property is a place where residents connect, grow, and thrive together." },
    { icon: FiAward, title: "Quality Promise", desc: "Every property on StayMate is physically verified by our team. We guarantee the quality and accuracy of every listing." },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-gradient py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About StayMate
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-purple-200 text-lg">
            We're on a mission to make PG and hostel booking as easy as ordering food online.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-5">Our Story</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-4">
            StayMate was born out of a personal struggle. Our founders, fresh graduates moving to Bangalore for their first jobs, spent weeks searching for a decent PG — dealing with unreliable listings, hidden charges, and unsafe accommodations.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            In 2022, they decided to build the platform they wished had existed. Today, StayMate serves over 10,000 residents across 50+ cities, with a mission to make every relocation experience smooth and trustworthy.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-10">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-4">
                  <v.icon className="text-purple-600" size={22} />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10">StayMate by the Numbers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { value: "10,000+", label: "Happy Residents" },
              { value: "500+", label: "Verified PGs" },
              { value: "50+", label: "Cities" },
              { value: "4.8/5", label: "Avg Rating" },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl py-6 px-4">
                <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-purple-300 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
};

export default AboutPage;
