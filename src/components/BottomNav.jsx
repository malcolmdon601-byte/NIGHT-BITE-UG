import { NavLink } from 'react-router-dom';
import { Home, Menu as MenuIcon, ShoppingCart, Clock } from 'lucide-react';

const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      <NavLink 
        to="/home" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <Home className="nav-icon" size={24} />
        <span>Home</span>
      </NavLink>
      <NavLink 
        to="/menu" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <MenuIcon className="nav-icon" size={24} />
        <span>Menu</span>
      </NavLink>
      <NavLink 
        to="/cart" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        style={{ position: 'relative' }}
      >
        <div style={{ position: 'relative' }}>
          <ShoppingCart className="nav-icon" size={24} />
          <span className="badge">2</span>
        </div>
        <span>Cart</span>
      </NavLink>
      <NavLink 
        to="/tracking" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <Clock className="nav-icon" size={24} />
        <span>Orders</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
