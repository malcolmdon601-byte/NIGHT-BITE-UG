import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { Search, Plus } from 'lucide-react';

const menuItems = [
  // Rolex
  { id: 1, name: "Classic Nyanya Mbisi Rolex", category: "Rolex", price: "UGX 5,000", desc: "2 eggs, tomatoes, onions, cabbage", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
  { id: 2, name: "Double Chicken Rolex", category: "Rolex", price: "UGX 12,000", desc: "2 eggs, shredded chicken, veggies", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop" },
  { id: 3, name: "Sausage Rolex", category: "Rolex", price: "UGX 6,000", desc: "2 eggs, beef sausage, veggies", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
  // Kikomando
  { id: 4, name: "Beef Kikomando", category: "Kikomando", price: "UGX 8,000", desc: "Sliced chapati with beef stew", image: "https://images.unsplash.com/photo-1544025162-81111421550a?q=80&w=600&auto=format&fit=crop" },
  { id: 5, name: "Beans Kikomando", category: "Kikomando", price: "UGX 4,000", desc: "Sliced chapati with rich beans stew", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=600&auto=format&fit=crop" },
  // Street Food
  { id: 6, name: "Beef Muchomo", category: "Street Food", price: "UGX 10,000", desc: "Roasted beef skewers with kachumbari", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop" },
  { id: 7, name: "TV Chicken & Chips", category: "Street Food", price: "UGX 15,000", desc: "Deep fried roadside chicken with fries", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop" },
  { id: 8, name: "Beef Samosas (Pair)", category: "Street Food", price: "UGX 2,000", desc: "Crispy fried pastry filled with spiced minced beef", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop" },
  // Drinks
  { id: 9, name: "Fresh Passion Juice", category: "Drinks", price: "UGX 3,000", desc: "Cold pressed local passion fruits", image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?q=80&w=600&auto=format&fit=crop" },
  { id: 10, name: "Coca-Cola 500ml", category: "Drinks", price: "UGX 2,500", desc: "Ice cold refreshing Coke", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop" },
  { id: 11, name: "Pepsi 500ml", category: "Drinks", price: "UGX 2,500", desc: "Ice cold refreshing Pepsi", image: "https://images.unsplash.com/photo-1629203851288-7ececa5f05c4?q=80&w=600&auto=format&fit=crop" },
  { id: 12, name: "Sprite 500ml", category: "Drinks", price: "UGX 2,500", desc: "Lemon-lime flavored soft drink", image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?q=80&w=600&auto=format&fit=crop" },
  // Snacks
  { id: 13, name: "Doritos Nacho Cheese", category: "Snacks", price: "UGX 6,000", desc: "Crunchy tortilla chips", image: "https://images.unsplash.com/photo-1600952841320-db92ec4047ca?q=80&w=600&auto=format&fit=crop" },
  { id: 14, name: "Pringles Original", category: "Snacks", price: "UGX 12,000", desc: "Classic salted potato crisps", image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=600&auto=format&fit=crop" }
];

const categories = ["All", "Rolex", "Kikomando", "Street Food", "Drinks", "Snacks"];

const Menu = () => {
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter(item => {
    const matchesCat = activeCat === "All" || item.category === activeCat;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <PageWrapper style={{ paddingTop: '20px' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>Our Menu</h2>

      <div style={{ position: 'relative', marginBottom: '20px' }}>
        <Search style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={20} />
        <input 
          type="text" 
          className="input-control" 
          placeholder="Search menu..." 
          style={{ width: '100%', paddingLeft: '48px', borderRadius: '30px' }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '20px', msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`btn ${activeCat === cat ? 'btn-primary' : 'glass-panel'}`}
            style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.9rem', whiteSpace: 'nowrap', border: 'none' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
        {filteredItems.map(item => (
          <div key={item.id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '4px', lineHeight: '1.2' }}>{item.name}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px', flex: 1 }}>{item.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ color: 'var(--primary-yellow)', fontWeight: 'bold', fontSize: '0.9rem' }}>{item.price}</span>
                <button 
                  style={{ background: 'var(--primary-orange)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#111', cursor: 'pointer' }}
                  onClick={() => navigate('/cart')}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
};

export default Menu;
