import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Pages
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import OrderTracking from './pages/OrderTracking';

// Components
import BottomNav from './components/BottomNav';

function AnimatedRoutes() {
  const location = useLocation();
  const hideNavPaths = ['/', '/login'];
  const showNav = !hideNavPaths.includes(location.pathname);

  return (
    <div className="app-wrapper">
      <main className="main-content" style={{ paddingBottom: showNav ? '80px' : '0' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Splash />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/tracking" element={<OrderTracking />} />
          </Routes>
        </AnimatePresence>
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
