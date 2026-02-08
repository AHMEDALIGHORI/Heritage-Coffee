
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

import CraftHeritage from './pages/CraftHeritage';

import Menu from './pages/Menu';

import Shop from './pages/Shop';

import History from './pages/History';

import BrewingGuide from './pages/BrewingGuide';

import ChemexGuide from './pages/ChemexGuide';

import ProductDetails from './pages/ProductDetails';

import ShoppingBag from './pages/ShoppingBag';

import Checkout from './pages/Checkout';

import OrderConfirmation from './pages/OrderConfirmation';

import Contact from './pages/Contact';

import SmoothScroll from './components/SmoothScroll';
import PageTransition from './components/PageTransition';
import CustomCursor from './components/CustomCursor';
import MobileMenu from './components/MobileMenu';
import { MobileMenuProvider } from './context/MobileMenuContext';

function App() {
  return (
    <MobileMenuProvider>
      <Router>
        <div className="noise-overlay"></div>
        <SmoothScroll />
        <CustomCursor />
        <MobileMenu />
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/story" element={<CraftHeritage />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/history" element={<History />} />
            <Route path="/brewing-guide" element={<BrewingGuide />} />
            <Route path="/chemex-guide" element={<ChemexGuide />} />
            <Route path="/product-details" element={<ProductDetails />} />
            <Route path="/cart" element={<ShoppingBag />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </PageTransition>
      </Router>
    </MobileMenuProvider>
  );
}

export default App;
