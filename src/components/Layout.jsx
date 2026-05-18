import { Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import HamburgerMenu from './HamburgerMenu';
import WhatsAppModal from './WhatsAppModal';
import FloatingWhatsApp from './FloatingWhatsApp';
import LogoModal from './LogoModal';

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col w-full" style={{ backgroundColor: '#FFF8F0' }}>
      <Navbar />
      <HamburgerMenu />
      <WhatsAppModal />
      <FloatingWhatsApp />
      <LogoModal />

      <main className="flex-1 w-full mt-24 md:mt-28 page-enter" key={location.pathname}>
        <Outlet />
      </main>

      <Footer />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          className: 'custom-toast',
        }}
      />
    </div>
  );
}
