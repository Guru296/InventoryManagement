import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  const links = [
    { path: '/', label: 'Dashboard' },
    { path: '/products', label: 'Products' },
    { path: '/customers', label: 'Customers' },
    { path: '/orders', label: 'Orders' },
  ]

  return (
    <nav style={{ backgroundColor: '#9FA1FF' }} className="shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-white font-bold text-xl tracking-wide">
          📦 Inventory Manager
        </h1>
        <div className="flex gap-6">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-white font-medium px-3 py-1 rounded-lg transition-all duration-200
                ${location.pathname === link.path
                  ? 'bg-white text-purple-500'
                  : 'hover:bg-white hover:text-purple-500'
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar