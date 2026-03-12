// src/components/ContactModal.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle, submitting, success, error

  // Listen for the custom event to open the modal from anywhere
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openContactModal', handleOpen);
    return () => window.removeEventListener('openContactModal', handleOpen);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.target);
    // You will replace this with your actual Web3Forms access key later
    formData.append("access_key", "a1910726-4baf-401f-9045-905d9eb9b0ff");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        setStatus("success");
        setTimeout(() => {
          setIsOpen(false);
          setStatus("idle");
        }, 3000); // Close automatically after 3 seconds
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center px-4 md:px-0 pointer-events-auto">
          
          {/* Backdrop Blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-none"
          />

          {/* The Modal Container */}
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-neutral-900 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl cursor-none"
          >
            
            {/* Close Button - Changed to cursor-pointer */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>

            <h3 className="text-3xl font-black uppercase tracking-tighter text-white mb-2">
              Initiate Comms.
            </h3>
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-8">
              Direct line to my inbox.
            </p>

            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="py-12 text-center"
              >
                <div className="text-emerald-500 text-5xl mb-4">✓</div>
                <p className="text-white font-bold uppercase tracking-widest text-sm">Message Transmitted</p>
                <p className="text-neutral-500 font-mono text-xs mt-2">I will be in touch shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name - Changed to cursor-text */}
                <div>
                  <label htmlFor="name" className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-2">Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    id="name" 
                    required 
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors cursor-text"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email - Changed to cursor-text */}
                <div>
                  <label htmlFor="email" className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-2">Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    id="email" 
                    required 
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors cursor-text"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Message - Changed to cursor-text */}
                <div>
                  <label htmlFor="message" className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    name="message" 
                    id="message" 
                    required 
                    rows="4"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white transition-colors resize-none cursor-text"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                {/* Submit Button - Changed to cursor-pointer */}
                <button 
                  type="submit" 
                  disabled={status === "submitting"}
                  className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  {status === "submitting" ? "Transmitting..." : "Send Message"}
                </button>

                {status === "error" && (
                  <p className="text-red-500 text-xs font-mono mt-2 text-center">Connection failed. Please try again.</p>
                )}

              </form>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}