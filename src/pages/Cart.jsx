import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { Minus, Plus, Trash2, MapPin, ChevronRight } from 'lucide-react';

const Cart = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('mtn');
  const [quantity, setQuantity] = useState(2);

  const handleCheckout = () => {
    navigate('/tracking');
  };

  return (
    <PageWrapper style={{ paddingTop: '20px' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: '24px' }}>Your Cart</h2>

      {/* Cart Items */}
      <div className="glass-panel" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '16px' }}>
          <img 
            src="https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=200&auto=format&fit=crop" 
            alt="Rolex" 
            style={{ width: '70px', height: '70px', borderRadius: '10px', objectFit: 'cover' }} 
          />
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>Classic Nyanya Mbisi Rolex</h4>
            <p style={{ color: 'var(--primary-yellow)', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '8px' }}>UGX 5,000</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.3)', padding: '4px 8px', borderRadius: '20px' }}>
                <Minus size={16} color="var(--text-muted)" onClick={() => setQuantity(Math.max(1, quantity - 1))} />
                <span>{quantity}</span>
                <Plus size={16} color="var(--primary-orange)" onClick={() => setQuantity(quantity + 1)} />
              </div>
              <Trash2 size={18} color="var(--danger)" />
            </div>
          </div>
        </div>

        <div style={{ paddingTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'var(--text-muted)' }}>
            <span>Subtotal</span>
            <span>UGX {5000 * quantity}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-muted)' }}>
            <span>Delivery Fee</span>
            <span>UGX 2,000</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem' }}>
            <span>Total</span>
            <span className="text-gradient">UGX {(5000 * quantity) + 2000}</span>
          </div>
        </div>
      </div>

      {/* Delivery Address */}
      <h3 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Delivery Address</h3>
      <div className="glass-panel" style={{ padding: '16px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: 'rgba(255,107,0,0.1)', padding: '10px', borderRadius: '50%' }}>
          <MapPin color="var(--primary-orange)" />
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontSize: '1rem' }}>Home</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Bukoto, near the main road, Kampala</p>
        </div>
        <ChevronRight color="var(--text-muted)" />
      </div>

      {/* Payment Method */}
      <h3 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Payment Method</h3>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
        <button 
          onClick={() => setPaymentMethod('mtn')}
          className={`glass-panel ${paymentMethod === 'mtn' ? 'active-payment' : ''}`}
          style={{ flex: 1, padding: '12px', textAlign: 'center', border: paymentMethod === 'mtn' ? '2px solid #ffcc00' : '1px solid var(--border-glass)', background: paymentMethod === 'mtn' ? 'rgba(255,204,0,0.1)' : 'var(--bg-card)' }}
        >
          <div style={{ fontWeight: 'bold', color: '#ffcc00' }}>MTN MoMo</div>
        </button>
        <button 
          onClick={() => setPaymentMethod('airtel')}
          style={{ flex: 1, padding: '12px', textAlign: 'center', border: paymentMethod === 'airtel' ? '2px solid #ff0000' : '1px solid var(--border-glass)', background: paymentMethod === 'airtel' ? 'rgba(255,0,0,0.1)' : 'var(--bg-card)' }}
          className="glass-panel"
        >
          <div style={{ fontWeight: 'bold', color: '#ff0000' }}>Airtel Money</div>
        </button>
        <button 
          onClick={() => setPaymentMethod('cash')}
          style={{ flex: 1, padding: '12px', textAlign: 'center', border: paymentMethod === 'cash' ? '2px solid var(--success)' : '1px solid var(--border-glass)', background: paymentMethod === 'cash' ? 'rgba(6,214,160,0.1)' : 'var(--bg-card)' }}
          className="glass-panel"
        >
          <div style={{ fontWeight: 'bold', color: 'var(--success)' }}>Cash</div>
        </button>
      </div>

      <button className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }} onClick={handleCheckout}>
        Place Order
      </button>
    </PageWrapper>
  );
};

export default Cart;
