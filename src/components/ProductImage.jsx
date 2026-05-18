import { useState } from 'react';

/**
 * ProductImage Component
 * ======================
 * Displays a product image with graceful fallback if image fails.
 * To update images: Replace files in /public/images/products/
 */
export default function ProductImage({ src, alt, className = '', style = {} }) {
  const [error, setError] = useState(false);

  // Generate a gradient color based on product name for fallback
  const getGradient = (name = '') => {
    const gradients = [
      'from-amber-400 to-orange-500',
      'from-green-400 to-emerald-600',
      'from-red-400 to-rose-600',
      'from-yellow-400 to-amber-500',
      'from-lime-400 to-green-600',
      'from-orange-400 to-red-500',
      'from-amber-300 to-yellow-500',
    ];
    const idx = name.charCodeAt(0) % gradients.length;
    return gradients[idx];
  };

  const initials = (alt || 'P')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (error) {
    return (
      <div
        className={`img-placeholder bg-gradient-to-br ${getGradient(alt)} ${className}`}
        style={style}
      >
        <div className="text-center p-4">
          <div className="text-5xl mb-2">🫙</div>
          <div className="text-white font-bold text-sm drop-shadow-lg text-center px-2 leading-tight">
            {alt}
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}
