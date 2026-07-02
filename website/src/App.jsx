import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Webinars from "./pages/Webinars";
import Consultations from "./pages/Consultations";
import EstatePlanning from "./pages/EstatePlanning";
import LearningPath from "./pages/LearningPath";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import GetStarted from "./pages/GetStarted";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/webinars" element={<Webinars />} />
        <Route path="/myconsultation" element={<Consultations />} />
        <Route path="/estate-planning" element={<EstatePlanning />} />
        <Route path="/estate-planning/path/:pathId" element={<LearningPath />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
