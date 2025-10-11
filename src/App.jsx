import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home';
import Sign from './auth/Sign';
import LoginUser from "./auth/Login";
import About from './pages/About';
import Blog from './pages/Blog';
import Event from './pages/Event';
import Contact from './pages/Contact';
import Course from './pages/Course';

export default function App() {
  return (
    <React.Fragment>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/event" element={<Event />} />
        <Route path="/course" element={<Course />} />
        <Route path="/login" element={<LoginUser />} />
        <Route path="/signup" element={<Sign />} />
      </Routes>
      <Footer />
    </React.Fragment>
  );
}
