import { createContext, useContext, useState, useEffect } from "react";
import { onAuthChange, logout as firebaseLogout, getUserRole } from "../firebase/auth";
import {
  createBooking as dbCreateBooking,
  cancelBooking as dbCancelBooking,
  listenToUserBookings,
} from "../firebase/db";
import toast from "react-hot-toast";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState("student"); // "student" | "owner"
  const [userLoading, setUserLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  // ── Firebase Auth listener ─────────────────────────────────────────────────
  useEffect(() => {
    const unsub = onAuthChange(async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const role = await getUserRole(firebaseUser.uid);
        setUserRole(role);
      } else {
        setUserRole("student");
      }
      setUserLoading(false);
    });
    return unsub;
  }, []);

  // ── Real-time bookings (students only) ────────────────────────────────────
  useEffect(() => {
    if (!user || userRole === "owner") {
      setBookings([]);
      return;
    }
    setBookingsLoading(true);
    const unsub = listenToUserBookings(user.uid, (data) => {
      setBookings(data);
      setBookingsLoading(false);
    });
    return unsub;
  }, [user, userRole]);

  const addBooking = async (bookingData) => {
    if (!user) return;
    try {
      return await dbCreateBooking({ ...bookingData, userId: user.uid });
    } catch {
      toast.error("Failed to save booking.");
      throw new Error("booking failed");
    }
  };

  const cancelBooking = async (bookingId) => {
    try {
      await dbCancelBooking(bookingId);
    } catch {
      toast.error("Failed to cancel booking.");
    }
  };

  const handleLogout = async () => {
    await firebaseLogout();
    setBookings([]);
    setUserRole("student");
    toast.success("Logged out successfully");
  };

  const openAuth = (mode = "login") => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const isOwner = userRole === "owner";

  return (
    <AppContext.Provider value={{
      user, userRole, isOwner, userLoading,
      logout: handleLogout,
      bookings, bookingsLoading, addBooking, cancelBooking,
      isAuthOpen, setIsAuthOpen,
      authMode, setAuthMode, openAuth,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
