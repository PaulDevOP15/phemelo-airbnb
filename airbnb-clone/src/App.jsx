import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import LocationPage from "./pages/LocationPage";
import LocationDetails from "./pages/LocationDetails";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Admin from "./pages/Admin";
import CreateListing from "./pages/CreateListing";
import ViewListing from "./pages/ViewListing";
import UpdateListing from "./pages/UpdateListing";
import AdminBookings from "./pages/AdminBookings";
import AdminUsers from "./pages/AdminUsers";

import HostLayout from "./components/HostLayout";
import HostDashboard from "./pages/host/HostDashboard";
import HostListings from "./pages/host/HostListings";
import HostBookings from "./pages/host/HostBookings";
import HostProfile from "./pages/host/HostProfile";

import MyBookings from "./pages/MyBookings";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Application shell — defines routing and shared layout
const AppContent = () => {
  const location = useLocation();
  // Apply homepage-specific styling to the hero section only
  const isHomePage = location.pathname === "/";

  return (
    <div className={`app-shell${isHomePage ? " app-shell--home" : ""}`}>
      <header className="app-header">
        <Navbar />
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/locations" element={<LocationPage />} />
          <Route path="/locations/:id" element={<LocationDetails />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly={true}>
                <Admin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/create"
            element={
              <ProtectedRoute adminOnly={true}>
                <CreateListing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/listings"
            element={
              <ProtectedRoute adminOnly={true}>
                <ViewListing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/listings/:id"
            element={
              <ProtectedRoute adminOnly={true}>
                <UpdateListing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/host"
            element={
              <ProtectedRoute hostOnly={true}>
                <HostLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<HostDashboard />} />
            <Route path="listings" element={<HostListings />} />
            <Route path="create" element={<CreateListing />} />
            <Route path="listings/:id" element={<UpdateListing />} />
            <Route path="bookings" element={<HostBookings />} />
            <Route path="profile" element={<HostProfile />} />
          </Route>

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
