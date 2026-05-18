import { useNavigate } from 'react-router-dom';
import { useUI } from '../context/UIContext';

const MENU_ITEMS = [
  { label: 'Home', action: 'navigate', to: '/' },
  { label: 'All Pickles', action: 'navigate', to: '/products?category=pickles' },
  { label: 'Best Sellers', action: 'scroll', to: '/', section: 'best-sellers' },
  { label: 'New Arrivals', action: 'scroll', to: '/', section: 'new-arrivals' },
  { label: 'About Us', action: 'navigate', to: '/about' },
  { label: 'Customer Reviews', action: 'navigate', to: '/reviews' },
  { label: 'Contact Us', action: 'navigate', to: '/contact' },
];

export default function HamburgerMenu() {
  const { isMenuOpen, closeMenu } = useUI();
  const navigate = useNavigate();

  const handleItemClick = (item) => {
    closeMenu();
    if (item.action === 'navigate') {
      navigate(item.to);
    } else if (item.action === 'scroll') {
      navigate(item.to);
      setTimeout(() => {
        const el = document.getElementById(item.section);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[90] modal-backdrop"
          style={{ backgroundColor: 'rgba(45,26,0,0.5)' }}
          onClick={closeMenu}
        />
      )}

      {/* Slide-in panel from RIGHT */}
      <div
        id="hamburger-menu"
        className={`fixed top-0 right-0 h-full w-80 max-w-[90vw] z-[100] flex flex-col transition-transform duration-[400ms] ease-in-out`}
        style={{
          transform: isMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          background: 'rgba(45, 26, 0, 0.97)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Close button */}
        <div className="flex justify-end p-5">
          <button
            onClick={closeMenu}
            id="close-menu-btn"
            className="w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors text-xl font-bold"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* Header */}
        <div className="px-8 pb-4 flex flex-col items-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-2xl">☰</span>
            <h2 className="text-white text-2xl font-serif font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Menu
            </h2>
          </div>
          <div className="h-px bg-white/20 mt-2 w-full max-w-[200px]" />
        </div>

        {/* Menu Items */}
        <nav className="flex-1 px-8 py-2 overflow-y-auto">
          <ul className="space-y-1">
            {MENU_ITEMS.map((item, i) => (
              <li key={i} className="text-center">
                <button
                  onClick={() => handleItemClick(item)}
                  className="w-full text-center text-white text-2xl font-medium py-3 px-0 transition-all duration-200 hover:scale-105 group"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  <span className="group-hover:text-amber-400 transition-colors duration-200">
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer of menu */}
        <div className="px-8 py-6 border-t border-white/10 flex justify-center">
          <p className="text-white/50 text-sm" style={{ fontFamily: "'Dancing Script', cursive", fontSize: '1.1rem' }}>
            Taste That Stays 🫙
          </p>
        </div>
      </div>
    </>
  );
}
