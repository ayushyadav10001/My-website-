import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto glass rounded-3xl overflow-hidden flex flex-col md:flex-row">
          <div className="p-12 md:w-1/2 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
            <h2 className="text-3xl font-bold mb-6">Let's Connect!</h2>
            <p className="text-blue-100 mb-12 leading-relaxed">
              I am always open to learning opportunities, collaborations, or just a friendly chat about technology.
            </p>
            
            <div className="space-y-6">
              <a href="mailto:ay981024@gmail.com" className="flex items-center gap-4 hover:translate-x-2 transition-transform">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <span>ay981024@gmail.com</span>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 hover:translate-x-2 transition-transform">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Github size={20} />
                </div>
                <span>github.com/ayushyadav</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 hover:translate-x-2 transition-transform">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Linkedin size={20} />
                </div>
                <span>linkedin.com/in/ayushyadav</span>
              </a>
            </div>
          </div>
          
          <div className="p-12 md:w-1/2">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  placeholder="Say hello..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-blue-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-500 transition-colors"
              >
                <Send size={18} />
                Send Message
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
