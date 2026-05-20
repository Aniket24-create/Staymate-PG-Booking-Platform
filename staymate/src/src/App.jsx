import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";

// Student Pages
import HomePage from "./pages/HomePage";
import ListingsPage from "./pages/ListingsPage";
import PGDetailsPage from "./pages/PGDetailsPage";
import BookingPage from "./pages/BookingPage";
import BookingConfirmationPage from "./pages/BookingConfirmationPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AboutPage from "./pages/AboutPage";

// Owner Pages
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import AddPGPage from "./pages/owner/AddPGPage";
import EditPGPage from "./pages/owner/EditPGPage";
import MyListingsPage from "./pages/owner/MyListingsPage";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* ── Student Routes ── */}
              <Route path="/" element={<HomePage />} />
              <Route path="/listings" element={<ListingsPage />} />
              <Route path="/pg/:id" element={<PGDetailsPage />} />
              <Route path="/booking/:id" element={<BookingPage />} />
              <Route path="/booking-confirmation/:id" element={<BookingConfirmationPage />} />
              <Route path="/my-bookings" element={<MyBookingsPage />} />
              <Route path="/about" element={<AboutPage />} />

              {/* ── Owner Routes ── */}
              <Route path="/owner-dashboard" element={<OwnerDashboard />} />
              <Route path="/add-pg" element={<AddPGPage />} />
              <Route path="/edit-pg/:id" element={<EditPGPage />} />
              <Route path="/my-listings" element={<MyListingsPage />} />
            </Routes>
          </main>
          <Footer />
          <AuthModal />
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "12px",
              background: "#1a0533",
              color: "#fff",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#a855f7", secondary: "#fff" } },
          }}
        />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
