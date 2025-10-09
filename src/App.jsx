import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home';
import Sign from './auth/Sign';
import LoginUser from "./auth/Login";

export default function App() {
  return (
    <React.Fragment>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/blog" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/event" element={<Home />} />
        <Route path="/course" element={<Home />} />
        <Route path="/login" element={<LoginUser />} />
        <Route path="/signup" element={<Sign />} />
      </Routes>
      <Footer />
    </React.Fragment>
  );
}
