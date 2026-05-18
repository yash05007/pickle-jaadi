import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen || isWhatsAppOpen || isLogoModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen, isWhatsAppOpen, isLogoModalOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsWhatsAppOpen(false);
        setIsLogoModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const openMenu = useCallback(() => setIsMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const openWhatsApp = useCallback(() => setIsWhatsAppOpen(true), []);
  const closeWhatsApp = useCallback(() => setIsWhatsAppOpen(false), []);
  const openLogoModal = useCallback(() => setIsLogoModalOpen(true), []);
  const closeLogoModal = useCallback(() => setIsLogoModalOpen(false), []);

  return (
    <UIContext.Provider
      value={{
        isMenuOpen, openMenu, closeMenu,
        isWhatsAppOpen, openWhatsApp, closeWhatsApp,
        isLogoModalOpen, openLogoModal, closeLogoModal,
        isScrolled,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
