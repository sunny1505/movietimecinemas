import Header from "./components/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Offers from "./pages/Offers";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieCard from "./pages/MovieCard";
import MovieDetails from "./pages/MovieDetails";
import Booking from "./pages/Booking";
import Payment from "./pages/Payment";
import Footer from "./components/Footer";
import Cinema from "./pages/Cinema";
import OfferDetails from "./pages/OfferDetails";  

import AboutUs from "./components/AboutUs";
import FAQ from "./components/FAQ";
import Careers from "./components/Careers";
import ContactUs from "./components/ContactUs";
import PrivacyPolicy from "./components/PrivacyPolicy";


export default function App() {
  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white">
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movie/:name" element={<MovieDetails />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/cinema" element={<Cinema />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/offers" element={<Offers />} />
         <Route path="/offer/:id" element={<OfferDetails />} />
         <Route path="/movie/:id" element={<MovieDetails />} />

          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/movie-card" element={<MovieCard />} />

        </Routes>
        <Footer />
      </Router>
    </div>
  );
}