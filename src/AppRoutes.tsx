import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Systems from "@/pages/Systems";
import SystemFamily from "@/pages/SystemFamily";
import Sectors from "@/pages/Sectors";
import Projects from "@/pages/Projects";
import Manufacturing from "@/pages/Manufacturing";
import QualitySafety from "@/pages/QualitySafety";
import Leadership from "@/pages/Leadership";
import About from "@/pages/About";
import Resources from "@/pages/Resources";
import Glossary from "@/pages/Glossary";
import Testing from "@/pages/Testing";
import SystemSelector from "@/pages/SystemSelector";
import CompareSystems from "@/pages/CompareSystems";
import ComparePair from "@/pages/ComparePair";
import Calculators from "@/pages/Calculators";
import CalculatorRoute from "@/pages/CalculatorRoute";
import RfqRoute from "@/pages/RfqRoute";
import FaqRoute from "@/pages/FaqRoute";
import JournalRoute from "@/pages/JournalRoute";
import Locations from "@/pages/Locations";
import LocationRoute from "@/pages/LocationRoute";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/systems" element={<Systems />} />
    <Route path="/systems/:slug" element={<SystemFamily />} />
    <Route path="/sectors" element={<Sectors />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/manufacturing" element={<Manufacturing />} />
    <Route path="/quality-safety" element={<QualitySafety />} />
    <Route path="/leadership" element={<Leadership />} />
    <Route path="/about" element={<About />} />
    <Route path="/resources" element={<Resources />} />
    <Route path="/glossary" element={<Glossary />} />
    <Route path="/testing" element={<Testing />} />
    <Route path="/system-selector" element={<SystemSelector />} />
    <Route path="/compare-systems" element={<CompareSystems />} />
    <Route path="/compare/:pair" element={<ComparePair />} />
    <Route path="/calculators" element={<Calculators />} />
    <Route path="/calculators/:slug" element={<CalculatorRoute />} />
    <Route path="/facade-quotation" element={<RfqRoute />} />
    <Route path="/faq" element={<FaqRoute />} />
    <Route path="/journal" element={<JournalRoute page="index" />} />
    <Route path="/journal/topic/:topic" element={<JournalRoute page="topic" />} />
    <Route path="/journal/:slug" element={<JournalRoute page="article" />} />
    <Route path="/locations" element={<Locations />} />
    <Route path="/locations/:slug" element={<LocationRoute />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
