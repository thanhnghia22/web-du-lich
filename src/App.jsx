import Hero from "./sections/Hero/Hero.jsx";
import Footer from "./components/layout/Footer/Footer.jsx";
import TourSection from "./sections/TourSection/TourSection.jsx";
import HotelSection from "./sections/HotelSection/HotelSection.jsx";

import "./App.css";

function App() {
  return (
     <>
      <Hero />
      <TourSection />
      <HotelSection />
      <Footer />
    </>
  );
}

export default App;