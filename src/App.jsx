import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuickLinks from "./components/ui/QuickLinks";
import ScrollToTop from "./components/ScrollToTop";
import Venue from "./pages/Venue"

// Pages (eagerly loaded)
import Home from "./pages/Home";
import Orators from "./pages/Orators";
import EventSchedule from "./pages/EventSchedule";
import SponsorshipPackages from "./pages/SponsorshipPackages";
import AboutOralMed from "./pages/About";
import ContactForm from "./pages/Contact";
import RotatingLogos from "./pages/RotatingLogos";
import AbstractSubmission from "./pages/AbstractSubmission";
import BrochureDownload from "./pages/BrochureDownload";
import FAQPage from "./pages/FAQPage";
import ExecutiveMembers from "./pages/Executive_members";
import banner from "./assets/banner.webp"
import ChatbotWidget from "./components/Chatbot/ChatbotWidget";

const pageMetadata = {
  "/": ["Smart Materials, Nanotech & Advanced Manufacturing Congress | Helix Conferences", "Explore the Smart Materials, Nanotech & Advanced Manufacturing Congress by Helix Conferences, bringing together materials researchers, engineers and industry innovators."],
  "/executive-panel-members/": ["Scientific & Executive Committee | Smart Materials Congress", "Meet the scientific and executive committee associated with the Smart Materials, Nanotech & Advanced Manufacturing Congress."],
  "/smartmaterials-orators": ["Speakers & Orators | Smart Materials Congress", "Discover speakers and invited experts featured in the Smart Materials, Nanotech & Advanced Manufacturing Congress."],
  "/about-smartmaterials": ["About the Smart Materials, Nanotech & Advanced Manufacturing Congress | Helix Conferences", "Learn about the Smart Materials, Nanotech & Advanced Manufacturing Congress and its focus on materials innovation."],
  "/smartmaterials-event-schedule": ["Conference Schedule | Smart Materials Congress", "Review the programme and session schedule for the Smart Materials, Nanotech & Advanced Manufacturing Congress."],
  "/venue": ["Conference Venue | Smart Materials Congress", "Find venue and location information for the Smart Materials, Nanotech & Advanced Manufacturing Congress."],
  "/contact": ["Contact the Organizers | Smart Materials Congress", "Contact Helix Conferences for enquiries about the Smart Materials, Nanotech & Advanced Manufacturing Congress."],
  "/smartmaterials-conference-tracks/": ["Conference Topics & Tracks | Smart Materials Congress", "Explore topics covering smart materials, nanotechnology, advanced composites, sensors and advanced manufacturing."],
  "/abstract-submission": ["Submit an Abstract | Smart Materials Congress", "Submit your research abstract for consideration in the Smart Materials, Nanotech & Advanced Manufacturing Congress."],
  "/brochure-download": ["Download the Conference Brochure | Smart Materials Congress", "Request the conference brochure for information about participation and presentation opportunities."],
  "/faq": ["Frequently Asked Questions | Smart Materials Congress", "Find answers to common questions about the Smart Materials Congress, participation, submissions and organizers."],
  "/event_partners": ["Sponsorship & Partnership Opportunities | Smart Materials Congress", "Explore sponsorship and partnership opportunities connected with the Smart Materials Congress."]
};

function PageMetadata() {
  const location = useLocation();
  useEffect(() => {
    const [title, description] = pageMetadata[location.pathname] || ["Smart Materials, Nanotech & Advanced Manufacturing Congress | Helix Conferences", "Information about the Smart Materials, Nanotech & Advanced Manufacturing Congress organized by Helix Conferences."];
    const canonicalUrl = "https://smartmaterials.helixconferences.com" + location.pathname;
    document.title = title;
    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [location.pathname]);
  return null;
}

function App() {

  useEffect(() => {
    const recordVisit = async () => {
      try {
        const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || "https://backend-code-6vqy.onrender.com";
        await fetch(`${API_BASE_URL}/api/record-visit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'omit' // use omit to avoid CORS issues if origin is not explicitly allowed, since we rely on unique_visits count anyway, or use include if needed.
        });
      } catch (err) {
        console.warn("Could not record visit:", err.message);
      }
    };
    recordVisit();
  }, []);

  const [showMiniNavbar, setShowMiniNavbar] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowMiniNavbar(window.scrollY < 90);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>

      <Router>
        <PageMetadata />
        <ScrollToTop />
        <QuickLinks />
        <Navbar showMiniNavbar={showMiniNavbar} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/executive-panel-members/" element={<ExecutiveMembers />} />
          <Route path="/smartmaterials-orators" element={<Orators />} />
          <Route path="/about-smartmaterials" element={<AboutOralMed />} />
          <Route path="/smartmaterials-event-schedule" element={<EventSchedule />} />
          <Route path="/venue" element={<Venue />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/smartmaterials-conference-tracks/" element={<RotatingLogos />} />
          <Route path="/abstract-submission" element={<AbstractSubmission />} />
          <Route path="/brochure-download" element={<BrochureDownload />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/event_partners" element={<SponsorshipPackages />} />
          {/* <Route path="/techmatics-orators/:id" element={<OratorDetails />} /> */}
          {/* <Route path="/executive-panel-members/:id" element={<EpmTemplate />} /> */}
        </Routes>
        <ChatbotWidget />
        <Footer />
      </Router>
      <div
        className="home"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Your content */}
      </div>
    </div>
  );
}

export default App;
