import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from "./components/layout/Layout";
import About from './pages/About/About';
import Home from './pages/Home/Home';
import Contact from './pages/Contact/Contact'
import AllProductsPage from './pages/Products/Listings/AllProductsPage'
import SalesPage from './pages/Products/Listings/SalesPage'
import SeasonalPage from './pages/Products/Listings/SeasonalPage'
import ProductPage from './pages/Products/ProductPage'

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/listings" element={<AllProductsPage />} />
          <Route path="/sale-listings" element={<SalesPage />} />
          <Route path="/seasonal-listings" element={<SeasonalPage />} />
          <Route path="/product/:productId" element={<ProductPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}