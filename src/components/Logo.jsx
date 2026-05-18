import { useState } from 'react';
import { useUI } from '../context/UIContext';
import { IMAGES } from '../config/images';

/**
 * Logo Component
 * =============
 * To change the logo image: Replace /public/images/logo.png with your logo file.
 * The component automatically falls back to text if the image fails to load.
 */
export default function Logo({ size = 'default' }) {
  const [imgError, setImgError] = useState(false);
  const { openLogoModal } = useUI();

  const sizeClasses = {
    default: 'h-12 w-auto',
    small: 'h-9 w-auto',
    large: 'h-16 w-auto',
  };

  const taglineClasses = {
    default: 'text-base',
    small: 'text-sm',
    large: 'text-xl',
  };

  return (
    <button onClick={openLogoModal} className="flex flex-col items-center group bg-transparent border-none outline-none cursor-pointer">
      <div className="flex items-center justify-center">
        {!imgError ? (
          <img
            src={IMAGES.logo}
            alt="THE PICKLE JAADI"
            className={`${sizeClasses[size]} object-contain transition-transform duration-300 group-hover:scale-105`}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`flex items-center justify-center bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl px-3 py-2`}>
            <span className="font-serif font-bold text-white text-lg tracking-wide">THE PICKLE JAADI</span>
          </div>
        )}
      </div>
      <span
        className={`font-script ${taglineClasses[size]} mt-0.5`}
        style={{ color: '#D4770A', fontFamily: "'Dancing Script', cursive" }}
      >
        Taste That Stays
      </span>
    </button>
  );
}
