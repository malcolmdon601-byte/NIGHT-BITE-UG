import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { Lock, Mail, ArrowRight } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <PageWrapper className="animate-fade-in" style={{ paddingTop: '40px' }}>
      <div className="glass-panel" style={{ padding: '30px', marginTop: '20px' }}>
        <h2 style={{ marginBottom: '8px', fontSize: '1.8rem' }}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
          {isLogin ? 'Login to order your favorite late-night meals' : 'Join NightBite UG and satisfy your cravings'}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" className="input-control" placeholder="John Doe" required />
            </div>
          )}

          <div className="input-group">
            <label>Email Address / Phone Number</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={20} />
              <input 
                type="text" 
                className="input-control" 
                placeholder="Enter email or +256..." 
                style={{ paddingLeft: '40px', width: '100%' }}
                required 
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={20} />
              <input 
                type="password" 
                className="input-control" 
                placeholder="••••••••" 
                style={{ paddingLeft: '40px', width: '100%' }}
                required 
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '20px', padding: '14px' }}
          >
            {isLogin ? 'Login' : 'Sign Up'} <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span 
              style={{ color: 'var(--primary-orange)', cursor: 'pointer', fontWeight: '600' }}
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Sign up' : 'Login'}
            </span>
          </p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Login;
