import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import DonationForm from "./components/DonationForm";
import LiveFeed from "./components/LiveFeed";
import NgoPartners from "./components/NgoPartners";
import StatsSection from "./components/StatsSection";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <HowItWorks />
      <DonationForm />
      <LiveFeed />
      <NgoPartners />
      <StatsSection />
      <Footer />
    </>
  );
}

export default App;