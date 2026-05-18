import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Splash = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      padding: '40px 20px',
      background: 'linear-gradient(to bottom, rgba(15, 17, 21, 0.2), rgba(15, 17, 21, 1)), url("https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{ zIndex: 10, textAlign: 'center' }}
      >
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }} className="text-gradient">NightBite UG</h1>
        <p style={{ fontSize: '1.2rem', color: '#e0e0e0', marginBottom: '40px', fontWeight: '300' }}>
          Satisfy your late-night cravings.<br />Fresh Ugandan food delivered fast.
        </p>

        <button 
          className="btn btn-primary" 
          style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}
          onClick={() => navigate('/login')}
        >
          Get Started <ChevronRight size={20} />
        </button>
      </motion.div>
    </div>
  );
};

export default Splash;
