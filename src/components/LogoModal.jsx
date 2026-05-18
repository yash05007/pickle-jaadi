import { useEffect } from 'react';
import { useUI } from '../context/UIContext';
import { IMAGES } from '../config/images';

export default function LogoModal() {
  const { isLogoModalOpen, closeLogoModal } = useUI();

  useEffect(() => {
    if (!isLogoModalOpen) return;
    const handleEsc = (e) => { if (e.key === 'Escape') closeLogoModal(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isLogoModalOpen, closeLogoModal]);

  if (!isLogoModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 modal-backdrop"
      style={{ backgroundColor: 'rgba(45,26,0,0.85)' }}
      onClick={(e) => { if (e.target === e.currentTarget) closeLogoModal(); }}
    >
      <div className="relative max-w-lg w-full bg-white rounded-3xl p-8 flex flex-col items-center justify-center animate-scale-in shadow-2xl">
        <button
          onClick={closeLogoModal}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-amber-50 text-amber-900 hover:bg-amber-100 transition-colors"
          aria-label="Close"
        >
          ✕
        </button>
        
        <img
          src={IMAGES.logo}
          alt="THE PICKLE JAADI"
          className="w-full max-w-[280px] h-auto object-contain mb-4"
        />
        
        <h2 
          className="text-4xl text-center"
          style={{ fontFamily: "'Dancing Script', cursive", color: '#D4770A' }}
        >
          Taste That Stays
        </h2>
      </div>
    </div>
  );
}
