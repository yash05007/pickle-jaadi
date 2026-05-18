/**
 * IMAGE CONFIGURATION FILE - THE PICKLE JAADI
 * =============================================
 * To replace any image, simply:
 * 1. Add your image file to /public/images/products/ folder
 * 2. Update the path below to match your filename
 * 
 * Logo: /public/images/logo.png
 * Products: /public/images/products/<filename>
 */

export const IMAGES = {
  // ========================================
  // LOGO - Replace logo.png in /public/images/
  // ========================================
  logo: '/images/logo.png',

  // ========================================
  // PRODUCT IMAGES
  // Replace files in /public/images/products/
  // ========================================
  products: {
    mangoAvakai: '/images/products/mango-avakai.jpg',
    sweetMangoAvakai: '/images/products/sweet-mango-avakai.jpg',
    tomatoPickle: '/images/products/tomato-pickle.jpg',
    oosirikai: '/images/products/oosirikai-pickle.jpg',
    mudhaMagaya: '/images/products/mudha-magaya.jpg',
    rasamPowder: '/images/products/rasam-powder.jpg',
    sambarPowder: '/images/products/sambar-powder.jpg',
  },

  // ========================================
  // HERO & BANNER IMAGES (optional)
  // ========================================
  hero: '/images/hero-bg.jpg',
};

export default IMAGES;
