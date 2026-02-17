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
import PatientBillingPage from "./components/PatientBillingPage";
import ErpCrmPage from "./components/ErpCrmPage";
import DataSciencePage from "./components/DataSciencePage";
import IndustrySubPage from "./components/IndustrySubPage";
import ConsultationPage from "./components/ConsultationPage";
import AboutPage from "./components/AboutPage";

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

const PatientBillingLayout = () => {
  return (
    <>
      <Header />
      <main>
        <PatientBillingPage />
      </main>
      <Footer />
    </>
  );
};

const ErpCrmLayout = () => {
  return (
    <>
      <Header />
      <main>
        <ErpCrmPage />
      </main>
      <Footer />
    </>
  );
};

const DataScienceLayout = () => {
  return (
    <>
      <Header />
      <main>
        <DataSciencePage />
      </main>
      <Footer />
    </>
  );
};

const AboutLayout = () => {
  return (
    <>
      <Header />
      <main>
        <AboutPage />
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
          <Route path="/patient-billing" element={<PatientBillingLayout />} />
          <Route path="/erp-crm" element={<ErpCrmLayout />} />
          <Route path="/data-science" element={<DataScienceLayout />} />
          <Route path="/industries/:slug" element={<IndustrySubPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
          <Route path="/about" element={<AboutLayout />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
