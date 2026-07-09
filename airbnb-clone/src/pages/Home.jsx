import HeroBanner from "../components/HeroBanner";
import InspirationSection from "../components/InspirationSection";
import DiscoverExperiences from "../components/DiscoverExperiences";
import ShopAirbnb from "../components/ShopAirbnb";
import HostingBanner from "../components/HostingBanner";
import FutureGetaways from "../components/FutureGetaways";
import "./Home.css";

// Homepage — hero banner and marketing sections
const Home = () => {
  return (
    <>
      <div className="home-hero-zone">
        <HeroBanner />
      </div>

      <div className="home-content">
        <div className="container">
          <InspirationSection />
          <DiscoverExperiences />
          <ShopAirbnb />
          <HostingBanner />
          <FutureGetaways />
        </div>
      </div>
    </>
  );
};

export default Home;
