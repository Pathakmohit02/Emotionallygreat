import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import AboutUs from "./components/AboutUs/AboutUs";
import Services from "./components/Services/Services";
import ContactUs from "./components/ContactUS/ContactUs";
import Footer from "./components/Footer/Footer";
import TechniquesList from "./components/TechniquesList/TechniquesList";
import ReviewsAndFeatured from "./components/ReviewsAndFeatured/ReviewsAndFeatured"; 

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <AboutUs />
      <Services />
      <TechniquesList />
      <ReviewsAndFeatured />
      <ContactUs />
      <Footer />
    </div>
  );
}

export default App;
