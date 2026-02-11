import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { PillarsSection } from "./components/PillarsSection";
import { IndustriesSection } from "./components/IndustriesSection";
import { ProofSection } from "./components/ProofSection";
import { AdvantageSection } from "./components/AdvantageSection";
import { SMEStackSection } from "./components/SMEStackSection";
import { CTABlock } from "./components/CTABlock";
import { Footer } from "./components/Footer";

const HomePage = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PillarsSection />
        <IndustriesSection />
        <ProofSection />
        <AdvantageSection />
        <SMEStackSection />
        <CTABlock />
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
