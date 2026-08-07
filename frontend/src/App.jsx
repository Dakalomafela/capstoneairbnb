import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LocationPage from "./pages/LocationPage";
import ListingDetails from "./pages/ListingDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import MyReservations from "./pages/MyReservations";
import CreateListing from "./pages/CreateListing";
import EditListing from "./pages/EditListing";
import ReservationsPage from "./pages/Reservationspage";
import MyHotelList from "./pages/Myhotellist";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/location/:location" element={<LocationPage />} />
        <Route path="/listing/:id" element={<ListingDetails />} />
        <Route path="/my-listings" element={<MyHotelList />} />
        <Route path="/reservations" element={<ReservationsPage />} />
        <Route path="/create-listing" element={<CreateListing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/host-reservations" element={<MyReservations />} />
        <Route path="/listings/edit/:id" element={<EditListing />} />
        <Route path="*" element={<Home />} />  {/* THIS MUST BE LAST! */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
