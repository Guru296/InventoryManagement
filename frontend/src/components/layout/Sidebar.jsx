import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/", section: "INVENTORY" },
    { name: "Products", path: "/products", section: "INVENTORY" },
    { name: "Customers", path: "/customers", section: "OPERATIONS" },
    { name: "Orders", path: "/orders", section: "OPERATIONS" },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div style={{ padding: '24px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', margin: 0 }}>InventoryPro</h1>
          <button 
            className="mobile-close-btn" 
            onClick={() => setIsOpen(false)}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '24px', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
        
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--text-subtle)',
            marginBottom: '12px',
            paddingLeft: '16px'
          }}>
            INVENTORY
          </div>
          {navItems.filter(item => item.section === 'INVENTORY').map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)} style={{
                display: 'block',
                padding: '8px 16px',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                marginBottom: '4px',
                borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                background: isActive ? 'var(--accent-muted)' : 'transparent',
                transition: 'background 200ms ease, border-left 200ms ease'
              }}>
                {item.name}
              </Link>
            );
          })}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div style={{
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--text-subtle)',
            marginBottom: '12px',
            paddingLeft: '16px'
          }}>
            OPERATIONS
          </div>
          {navItems.filter(item => item.section === 'OPERATIONS').map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)} style={{
                display: 'block',
                padding: '8px 16px',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                marginBottom: '4px',
                borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                background: isActive ? 'var(--accent-muted)' : 'transparent',
                transition: 'background 200ms ease, border-left 200ms ease'
              }}>
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}