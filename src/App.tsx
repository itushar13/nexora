import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import AboutUs from './components/AboutUs'
import Blog from './components/Blog'
import ServiceDetail from './components/ServiceDetail'
import BlogDetail from './components/BlogDetail'
import Contact from './components/Contact'
import Pages from './components/Pages'
import Careers from './components/Careers'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pages" element={<Pages />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
