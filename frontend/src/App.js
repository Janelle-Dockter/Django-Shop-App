import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Layout from "./components/layout/Layout";
import About from './pages/About/About';
import Home from './pages/Home/Home';
import Contact from './pages/Contact/Contact'
import Products from './pages/Products/Products'

export default function App() {
  return (
    <Layout>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </Router>
    </Layout>
    
  );
}