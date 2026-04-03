import { motion } from 'motion/react';
import { User, Target, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass rounded-2xl p-8 aspect-square flex items-center justify-center">
                <User size={120} className="text-blue-400" />
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-[1.5]"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3">
              <span className="text-blue-500">01.</span> About Me
            </h2>
            <div className="space-y-6 text-lg text-slate-400 leading-relaxed">
              <p>
                Hello! I'm <span className="text-white font-medium">Ayush Yadav</span>, a first-year BTech Computer Science student with a deep-seated curiosity for how things work in the digital world.
              </p>
              <p>
                My journey into tech started with a simple question: "How are software built?" This curiosity led me to pursue CSE, where I am currently building a rock-solid foundation in programming and logical thinking.
              </p>
              <p>
                I believe that <span className="text-blue-400">consistency</span> and a <span className="text-purple-400">growth mindset</span> are the keys to becoming a great developer. Even though I'm at the beginning of my path, I approach every challenge with enthusiasm and a willingness to learn.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div className="glass p-6 rounded-xl">
                <Target className="text-blue-500 mb-4" size={28} />
                <h3 className="text-white font-semibold mb-2">My Goal</h3>
                <p className="text-sm text-slate-500">To master software engineering principles and build impactful solutions.</p>
              </div>
              <div className="glass p-6 rounded-xl">
                <Zap className="text-purple-500 mb-4" size={28} />
                <h3 className="text-white font-semibold mb-2">My Philosophy</h3>
                <p className="text-sm text-slate-500">"Building my future in tech, one step at a time."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
