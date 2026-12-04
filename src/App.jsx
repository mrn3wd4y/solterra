import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Subscriptions from './pages/Subscriptions.jsx';
import Wholesale from './pages/Wholesale.jsx';
import Story from './pages/Story.jsx';
import Learn from './pages/Learn.jsx';
import Article from './pages/Article.jsx';
import Locations from './pages/Locations.jsx';
import Contact from './pages/Contact.jsx';
import Merch from './pages/Merch.jsx';
import Quiz from './pages/Quiz.jsx';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/merch" element={<Merch />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="/story" element={<Story />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:slug" element={<Article />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="container section"><h2>Không tìm thấy trang</h2></div>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}



