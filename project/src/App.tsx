import Header from "./components/Header";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Brands />
        <Products />
        <WhyChooseUs />
        <Reviews />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}
