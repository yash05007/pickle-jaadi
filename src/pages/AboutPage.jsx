import { useUI } from '../context/UIContext';

const TEAM = [
  {
    name: 'ADI LAKSHMI KANDULA',
    role: 'Founder & Master Chef',
    avatar: 'AL',
    bio: 'Adi Lakshmi brings generations of traditional Andhra pickle-making knowledge to every jar. Her passion for authentic flavors and commitment to quality is the heart of THE PICKLE JAADI.',
  },
];

const VALUES = [
  { icon: '🏠', title: 'Home Kitchen', desc: 'Every batch made in our home kitchen with love and care, just like your grandmother would make.' },
  { icon: '🌿', title: 'No Preservatives', desc: 'Only natural ingredients. No artificial colors, flavors, or preservatives. Ever.' },
  { icon: '🛢️', title: 'Cold-Pressed Oil', desc: 'We use only the finest cold-pressed sesame and groundnut oils for authentic taste.' },
  { icon: '👨‍👩‍👧', title: 'Family Recipes', desc: 'Recipes passed down through generations, preserving the authentic Andhra taste.' },
  { icon: '🚚', title: 'Fresh Delivery', desc: 'Every order freshly prepared and delivered directly to your doorstep.' },
];

export default function AboutPage() {
  const { openWhatsApp } = useUI();

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      {/* Hero */}
      <div
        className="py-16 px-4 text-center"
        style={{ background: 'linear-gradient(135deg, #2D1A00, #7B3F00)' }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
          Our Story
        </h1>
        <p className="text-amber-400 text-xl" style={{ fontFamily: "'Dancing Script', cursive" }}>
          Made with love, served with pride
        </p>
      </div>

      <div className="w-full py-12">
        <div className="page-container max-w-5xl">
        {/* Story Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-amber-100 mb-10">
          <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
            <div className="text-6xl mb-6">🫙</div>
            <h2 className="text-2xl md:text-3xl font-bold mb-5" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
              THE PICKLE JAADI — A Labor of Love
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Born from a simple desire to share the authentic flavors of traditional Andhra cooking, THE PICKLE JAADI started as a small home venture. Adi Lakshmi Kandula, armed with her family's prized recipes and an unwavering commitment to quality, began making pickles the old-fashioned way — with patience, the finest ingredients, and a whole lot of love.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
              What makes our pickles special? It's the little things. We source fresh, seasonal produce directly from local farmers. We use only cold-pressed oils — never refined. Our spice blends are ground fresh in small batches. And every jar is filled by hand and sealed with care.
            </p>
            <p className="text-gray-600 leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Today, thousands of families enjoy THE PICKLE JAADI's products across India. But our spirit remains the same — to deliver that genuine, home-cooked taste that makes every meal feel like a family gathering.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            Our Promise to You
          </h2>
          <div className="flex flex-wrap justify-center gap-5">
            {VALUES.map((val, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100 hover:shadow-md transition-all hover:-translate-y-1 w-full sm:w-64 text-center"
              >
                <div className="text-4xl mb-3 flex justify-center">{val.icon}</div>
                <h3 className="font-semibold text-base mb-2" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                  {val.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            Meet the Maker
          </h2>
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl p-8 shadow-sm border border-amber-100 flex flex-col sm:flex-row gap-6 items-center max-w-2xl mx-auto"
            >
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #D4770A, #F5A623)', fontFamily: "'Poppins', sans-serif" }}
              >
                {member.avatar}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                  {member.name}
                </h3>
                <p className="text-amber-600 text-sm font-medium mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="rounded-3xl p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #D4770A, #F5A623)' }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Experience the Difference
          </h2>
          <p className="text-white/80 mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Try our handcrafted pickles and taste the difference that love makes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="px-8 py-3.5 rounded-full bg-white font-bold text-sm transition-all hover:scale-105"
              style={{ color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
            >
              Shop Now 🛒
            </a>
            <button
              onClick={openWhatsApp}
              className="px-8 py-3.5 rounded-full bg-white/20 text-white font-bold text-sm border-2 border-white/40 transition-all hover:scale-105 hover:bg-white/30"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Chat on WhatsApp 💬
            </button>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
