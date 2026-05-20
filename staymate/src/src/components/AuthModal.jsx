import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { FiX, FiMail, FiLock, FiUser, FiPhone, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { MdHotel } from "react-icons/md";
import { FaUserGraduate, FaBuilding } from "react-icons/fa";
import toast from "react-hot-toast";
import { signUp, login, loginWithGoogle } from "../firebase/auth";
import { useApp } from "../context/AppContext";

const AuthModal = () => {
  const { isAuthOpen, setIsAuthOpen, authMode, setAuthMode } = useApp();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState("student");
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (authMode === "signup") {
        await signUp({ ...data, role: selectedRole });
        toast.success(`Account created! Welcome to StayMate 🎉`);
      } else {
        await login(data);
        toast.success("Welcome back! 👋");
      }
      setIsAuthOpen(false);
      reset();
    } catch (err) {
      const msg =
        err.code === "auth/email-already-in-use" ? "Email already registered." :
        err.code === "auth/user-not-found" ? "No account found with this email." :
        err.code === "auth/wrong-password" ? "Incorrect password." :
        err.code === "auth/invalid-credential" ? "Invalid email or password." :
        err.code === "auth/network-request-failed" ? "Network error. Check your connection." :
        "Something went wrong. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle(selectedRole);
      toast.success("Signed in with Google! 🎉");
      setIsAuthOpen(false);
    } catch {
      toast.error("Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setAuthMode(authMode === "login" ? "signup" : "login");
    reset();
  };

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsAuthOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="hero-gradient p-6 text-white">
              <button
                onClick={() => setIsAuthOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
              >
                <FiX size={18} />
              </button>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <MdHotel className="text-white text-lg" />
                </div>
                <span className="font-bold text-lg">StayMate</span>
              </div>
              <h2 className="text-2xl font-bold">
                {authMode === "login" ? "Welcome back!" : "Create account"}
              </h2>
              <p className="text-purple-200 text-sm mt-1">
                {authMode === "login" ? "Sign in to continue" : "Join thousands of happy residents"}
              </p>
            </div>

            <div className="p-6">
              {/* Role Selector (signup only) */}
              {authMode === "signup" && (
                <div className="mb-5">
                  <p className="text-sm font-medium text-gray-700 mb-2">I am a...</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: "student", label: "Student / Tenant", icon: FaUserGraduate, desc: "Looking for PG" },
                      { value: "owner", label: "PG Owner", icon: FaBuilding, desc: "List my property" },
                    ].map((role) => (
                      <button
                        key={role.value}
                        type="button"
                        onClick={() => setSelectedRole(role.value)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                          selectedRole === role.value
                            ? "border-purple-500 bg-purple-50"
                            : "border-gray-200 hover:border-purple-200"
                        }`}
                      >
                        <role.icon className={selectedRole === role.value ? "text-purple-600" : "text-gray-400"} size={22} />
                        <div className="text-center">
                          <div className={`text-xs font-semibold ${selectedRole === role.value ? "text-purple-700" : "text-gray-700"}`}>
                            {role.label}
                          </div>
                          <div className="text-xs text-gray-400">{role.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Google Button */}
              <button
                onClick={handleGoogle}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all mb-4 disabled:opacity-60"
              >
                <FcGoogle size={20} />
                Continue with Google
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400">or with email</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {authMode === "signup" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                    <div className="relative">
                      <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        {...register("name", { required: "Name is required" })}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                      />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                {authMode === "signup" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                    <div className="relative">
                      <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        {...register("phone")}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })}
                      type={showPass ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 text-sm font-semibold text-white btn-primary rounded-xl shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Processing...</>
                  ) : (
                    authMode === "login" ? "Sign In" : "Create Account"
                  )}
                </button>
              </form>

              <p className="text-center text-sm text-gray-500 mt-4">
                {authMode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                <button onClick={switchMode} className="text-purple-600 font-semibold hover:underline">
                  {authMode === "login" ? "Sign Up" : "Sign In"}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
