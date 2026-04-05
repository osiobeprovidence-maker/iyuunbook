import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Lookbook from "./pages/Lookbook";
import ProviderProfile from "./pages/ProviderProfile";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import BookingHistory from "./pages/BookingHistory";
import ManageServices from "./pages/ManageServices";
import ManagePortfolio from "./pages/ManagePortfolio";
import ManageTeam from "./pages/ManageTeam";
import Analytics from "./pages/Analytics";
import Payments from "./pages/Payments";
import Subscription from "./pages/Subscription";
import { AuthProvider } from "./lib/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Lookbook />} />
            <Route path="auth" element={<Auth />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/edit" element={<EditProfile />} />
            <Route path="profile/bookings" element={<BookingHistory />} />
            <Route path="profile/services" element={<ManageServices />} />
            <Route path="profile/portfolio" element={<ManagePortfolio />} />
            <Route path="profile/team" element={<ManageTeam />} />
            <Route path="profile/analytics" element={<Analytics />} />
            <Route path="profile/payments" element={<Payments />} />
            <Route path="profile/subscription" element={<Subscription />} />
            <Route path="p/:id" element={<ProviderProfile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

