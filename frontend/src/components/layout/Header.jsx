import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header({ toggleSidebar }) {
  const location = useLocation();
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/products': return 'Products';
      case '/customers': return 'Customers';
      case '/orders': return 'Orders';
      default: return 'InventoryPro';
    }
  };

  return (
    <header className="app-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          className="hamburger-btn"
          onClick={toggleSidebar}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '4px' }}
        >
          <div style={{ width: '20px', height: '2px', background: 'currentColor' }}></div>
          <div style={{ width: '20px', height: '2px', background: 'currentColor' }}></div>
          <div style={{ width: '20px', height: '2px', background: 'currentColor' }}></div>
        </button>
        <h2 style={{ fontSize: '18px' }}>{getPageTitle()}</h2>
        <div className="header-workspace" style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
          / Workspace
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button onClick={toggleTheme} className="btn-secondary" style={{ padding: '4px 12px', fontSize: '12px', whiteSpace: 'nowrap' }}>
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ 
            width: '28px', 
            height: '28px', 
            borderRadius: '3px', 
            background: 'var(--bg-raised)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            fontSize: '12px'
          }}>
            AD
          </div>
          <span className="header-admin-text" style={{ fontSize: '14px' }}>Admin</span>
        </div>
      </div>
    </header>
  );
}