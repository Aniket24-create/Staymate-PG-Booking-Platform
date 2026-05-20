import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([
    {
      id: "BK001",
      pgId: 3,
      pgName: "The Purple Abode",
      location: "Indiranagar, Bangalore",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80",
      roomType: "Single",
      checkIn: "2024-04-01",
      checkOut: "2024-09-30",
      price: 12000,
      status: "Active",
      bookingDate: "2024-03-15",
      paymentMethod: "UPI",
      guestName: "Rahul Verma",
    },
  ]);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  const addBooking = (booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const cancelBooking = (id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b))
    );
  };

  const openAuth = (mode = "login") => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        bookings,
        addBooking,
        cancelBooking,
        isAuthOpen,
        setIsAuthOpen,
        authMode,
        setAuthMode,
        openAuth,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
