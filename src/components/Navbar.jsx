import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import Logo from './Logo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Products', to: '/products' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const { isScrolled, openMenu } = useUI();
  const location = useLocation();

  const isActive = (to) => location.pathname === to;

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-scrolled shadow-lg' : 'bg-white/95 shadow-sm'
      }`}
    >
      <div className="page-container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* LEFT: Logo */}
          <div className="flex-shrink-0">
            <Logo size="default" />
          </div>

          {/* RIGHT: Desktop nav links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link font-medium text-sm lg:text-base transition-colors duration-200 ${
                  isActive(link.to)
                    ? 'text-amber-600 font-semibold'
                    : 'text-gray-700'
                }`}
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {link.label}
              </Link>
            ))}

            {/* Cart icon */}
            <Link
              to="/cart"
              id="cart-nav-btn"
              className="relative flex items-center gap-1.5 font-medium text-sm lg:text-base text-gray-700 nav-link transition-colors duration-200"
            >
              <span className="text-xl">🛒</span>
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-bold px-1 animate-bounce-once">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {/* Hamburger */}
            <button
              id="hamburger-btn"
              onClick={openMenu}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-amber-50 transition-colors duration-200"
              aria-label="Open menu"
            >
              <div className="flex flex-col gap-1.5">
                <span className="block w-5 h-0.5 bg-gray-700 rounded-full"></span>
                <span className="block w-5 h-0.5 bg-gray-700 rounded-full"></span>
                <span className="block w-4 h-0.5 bg-gray-700 rounded-full"></span>
              </div>
            </button>
          </div>

          {/* Mobile: Cart + Hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <Link to="/cart" className="relative p-2">
              <span className="text-2xl">🛒</span>
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full min-w-[16px] h-[16px] flex items-center justify-center font-bold px-0.5">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={openMenu}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-amber-50 transition-colors"
              aria-label="Open menu"
            >
              <div className="flex flex-col gap-1.5">
                <span className="block w-5 h-0.5 bg-gray-700 rounded-full"></span>
                <span className="block w-5 h-0.5 bg-gray-700 rounded-full"></span>
                <span className="block w-4 h-0.5 bg-gray-700 rounded-full"></span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
