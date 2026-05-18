import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { Search, MapPin, Star, Clock } from 'lucide-react';

const popularItems = [
  {
    id: 1,
    name: "Classic Nyanya Mbisi Rolex",
    price: "UGX 5,000",
    rating: 4.8,
    time: "15-20 min",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Double Chicken Rolex",
    price: "UGX 12,000",
    rating: 4.9,
    time: "20-25 min",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop" // Mock food image
  }
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <PageWrapper style={{ paddingTop: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={14} color="var(--primary-orange)" /> Delivering to
          </p>
          <h3 style={{ fontSize: '1.2rem' }}>Bukoto, Kampala</h3>
        </div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-yellow)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#111', fontWeight: 'bold' }}>
          JD
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '30px' }}>
        <Search style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={20} />
        <input 
          type="text" 
          className="input-control" 
          placeholder="Search for Rolex, drinks, snacks..." 
          style={{ width: '100%', paddingLeft: '48px', borderRadius: '30px', backgroundColor: 'var(--bg-card)' }}
          onClick={() => navigate('/menu')}
        />
      </div>

      {/* Hero Banner */}
      <div className="glass-panel" style={{ padding: '20px', marginBottom: '30px', background: 'linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,183,3,0.1))', border: '1px solid rgba(255,107,0,0.3)' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Midnight Cravings?</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '16px', fontSize: '0.9rem' }}>Get 20% off your first late-night Rolex order!</p>
        <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => navigate('/menu')}>Order Now</button>
      </div>

      {/* Categories */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.2rem' }}>Categories</h3>
          <span style={{ color: 'var(--primary-orange)', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => navigate('/menu')}>See All</span>
        </div>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          {['Rolex', 'Kikomando', 'Street Food', 'Drinks', 'Snacks'].map((cat, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '12px 20px', whiteSpace: 'nowrap', borderRadius: '20px', cursor: 'pointer' }} onClick={() => navigate('/menu')}>
              {cat}
            </div>
          ))}
        </div>
      </div>

      {/* Popular Near You */}
      <div>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Popular Near You</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {popularItems.map(item => (
            <div key={item.id} className="glass-panel" style={{ display: 'flex', padding: '12px', gap: '16px' }}>
              <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>{item.name}</h4>
                <p style={{ color: 'var(--primary-yellow)', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '6px' }}>{item.price}</p>
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={12} color="var(--primary-yellow)" /> {item.rating}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {item.time}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button className="btn btn-primary" style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem' }} onClick={() => navigate('/cart')}>Add</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

export default Home;
