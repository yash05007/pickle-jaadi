import { useState } from 'react';
import { useUI } from '../context/UIContext';
import toast from 'react-hot-toast';

const WHATSAPP_NUMBER = '917013883773';

export default function ContactPage() {
  const { openWhatsApp } = useUI();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast.error('Please fill name and message', {
        style: { borderRadius: '12px', background: '#2D1A00', color: '#FFF8F0', fontFamily: "'Poppins', sans-serif" },
      });
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    setSubmitted(true);
    toast.success('Message sent! We\'ll get back to you soon. 😊', {
      style: { borderRadius: '12px', background: '#2D1A00', color: '#FFF8F0', fontFamily: "'Poppins', sans-serif" },
    });
  };

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      {/* Hero */}
      <div
        className="py-14 px-4 text-center"
        style={{ background: 'linear-gradient(135deg, #2D1A00, #7B3F00)' }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Contact Us
        </h1>
        <p className="text-white/70 text-base" style={{ fontFamily: "'Poppins', sans-serif" }}>
          We'd love to hear from you!
        </p>
        <p className="text-amber-400 text-xl mt-1" style={{ fontFamily: "'Dancing Script', cursive" }}>
          Always here for you 💛
        </p>
      </div>

      <div className="w-full py-12">
        <div className="page-container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
              Get in Touch
            </h2>

            {/* WhatsApp Card */}
            <div
              className="rounded-2xl p-6 mb-5 text-white"
              style={{ background: 'linear-gradient(135deg, #128C7E, #25D366)' }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-base" style={{ fontFamily: "'Poppins', sans-serif" }}>WhatsApp</h3>
                  <p className="text-white/80 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>ADI LAKSHMI KANDULA</p>
                </div>
              </div>
              <p className="text-2xl font-bold mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>+91 7013883773</p>
              <button
                onClick={openWhatsApp}
                id="contact-whatsapp-btn"
                className="w-full py-3 bg-white rounded-xl font-bold text-sm transition-all hover:scale-[1.02]"
                style={{ color: '#25D366', fontFamily: "'Poppins', sans-serif" }}
              >
                Start Chat →
              </button>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
                <h3 className="font-semibold mb-1" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>⏰ Response Time</h3>
                <p className="text-gray-600 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  We typically reply within 2–4 hours on WhatsApp during business hours (9 AM – 8 PM IST).
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
                <h3 className="font-semibold mb-1" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>📦 Order Inquiries</h3>
                <p className="text-gray-600 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  For bulk orders, custom packaging, or corporate gifting, please reach out on WhatsApp.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
                <h3 className="font-semibold mb-1" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>🌍 Delivery</h3>
                <p className="text-gray-600 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  We deliver across India. International shipping available on request.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-amber-100">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 text-sm mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    Thank you for reaching out. We'll get back to you soon!
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }); }}
                    className="px-6 py-2.5 rounded-xl text-sm font-medium text-white"
                    style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold mb-6" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                    Send a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                      { id: 'contact-name', label: 'Your Name *', field: 'name', placeholder: 'Full name', type: 'text' },
                      { id: 'contact-email', label: 'Email (Optional)', field: 'email', placeholder: 'email@example.com', type: 'email' },
                      { id: 'contact-phone', label: 'Phone (Optional)', field: 'phone', placeholder: 'Mobile number', type: 'tel' },
                    ].map((f) => (
                      <div key={f.id}>
                        <label className="block text-sm font-medium mb-1.5" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                          {f.label}
                        </label>
                        <input
                          id={f.id}
                          type={f.type}
                          value={form[f.field]}
                          onChange={handleChange(f.field)}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white text-sm transition-colors"
                          style={{ fontFamily: "'Poppins', sans-serif", color: '#2D1A00' }}
                        />
                      </div>
                    ))}
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder="How can we help you?"
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white text-sm transition-colors resize-none"
                        style={{ fontFamily: "'Poppins', sans-serif", color: '#2D1A00' }}
                      />
                    </div>
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-2xl font-bold text-white text-sm transition-all hover:opacity-90 hover:scale-[1.02] disabled:opacity-70 flex items-center justify-center gap-2"
                      style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : '📨 Send Message'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
