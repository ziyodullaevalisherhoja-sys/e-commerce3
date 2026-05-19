import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Legal from './pages/Legal';
import Employers from './pages/Employers';
import './App.css';

function App() {
  return (
    <Router>
      <div className="page-transition-wrapper">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Employers />} />
            <Route path="/employers" element={<Employers />} />
            <Route path="/candidates" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/terms" element={<Legal />} />
            {/* Redirects or 404 can be added later */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
