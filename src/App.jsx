import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import Products from "./pages/Products";
import PastWorks from "./pages/PastWorks";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/past-works" element={<PastWorks />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <WhatsAppButton />
      <Footer />
    </BrowserRouter>
  );
}
