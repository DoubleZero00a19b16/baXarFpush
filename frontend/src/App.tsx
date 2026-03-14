import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AdsManager from "./pages/AdsManager";
import Robots from "./pages/Robots";
import Analytics from "./pages/Analytics";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ads" element={<AdsManager />} />
          <Route path="/robots" element={<Robots />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
