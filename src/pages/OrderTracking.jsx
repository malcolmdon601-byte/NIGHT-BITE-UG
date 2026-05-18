import { useState, useEffect } from 'react';
import PageWrapper from '../components/PageWrapper';
import { CheckCircle2, Clock, MapPin, Phone, ChefHat, Bike } from 'lucide-react';

const OrderTracking = () => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    // Mock tracking progress
    const timer1 = setTimeout(() => setStep(2), 3000);
    const timer2 = setTimeout(() => setStep(3), 6000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const steps = [
    { id: 1, title: 'Order Confirmed', time: '11:45 PM', icon: <CheckCircle2 /> },
    { id: 2, title: 'Preparing Food', time: '11:50 PM', icon: <ChefHat /> },
    { id: 3, title: 'On The Way', time: '12:05 AM', icon: <Bike /> },
    { id: 4, title: 'Delivered', time: 'Est. 12:15 AM', icon: <MapPin /> }
  ];

  return (
    <PageWrapper style={{ paddingTop: '20px' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: '24px' }}>Track Order</h2>

      {/* Map Placeholder */}
      <div className="glass-panel" style={{ height: '200px', marginBottom: '24px', overflow: 'hidden', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(0,0,0,0.4)' }}>
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" 
          alt="Map" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5, position: 'absolute' }} 
        />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <MapPin size={40} color="var(--primary-orange)" style={{ marginBottom: '8px' }} />
          <div style={{ background: 'var(--bg-card)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold' }}>
            Est. Arrival: 15 mins
          </div>
        </div>
      </div>

      {/* Driver Info */}
      <div className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <img 
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop" 
          alt="Driver" 
          style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} 
        />
        <div style={{ flex: 1 }}>
          <h4 style={{ fontSize: '1rem', marginBottom: '2px' }}>Kato Emmanuel</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> Boda Boda - UED 450X
          </p>
        </div>
        <div style={{ background: 'rgba(6, 214, 160, 0.1)', padding: '12px', borderRadius: '50%', color: 'var(--success)' }}>
          <Phone size={20} />
        </div>
      </div>

      {/* Timeline */}
      <div className="glass-panel" style={{ padding: '24px 20px' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Order Status</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
          {/* Vertical Line */}
          <div style={{ position: 'absolute', left: '15px', top: '20px', bottom: '20px', width: '2px', background: 'var(--border-glass)', zIndex: 1 }} />
          
          {steps.map((s, idx) => {
            const isActive = step >= s.id;
            return (
              <div key={s.id} style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 2 }}>
                <div style={{ 
                  width: '32px', height: '32px', borderRadius: '50%', 
                  background: isActive ? 'var(--primary-orange)' : 'var(--bg-card)', 
                  border: isActive ? 'none' : '2px solid var(--border-glass)',
                  display: 'flex', justifyContent: 'center', alignItems: 'center',
                  color: isActive ? '#111' : 'var(--text-muted)',
                  transition: 'all 0.3s ease'
                }}>
                  {s.icon}
                </div>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', paddingTop: '4px' }}>
                  <span style={{ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'var(--text-main)' : 'var(--text-muted)' }}>
                    {s.title}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
};

export default OrderTracking;
