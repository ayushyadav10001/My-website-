import { motion } from 'motion/react';
import { Rocket, Sparkles, Layout } from 'lucide-react';

const futureProjects = [
  {
    title: 'Student Management System',
    description: 'A CLI-based application to manage student records using C and file handling.',
    icon: <Layout className="text-blue-400" />,
    tags: ['C Programming', 'File Handling']
  },
  {
    title: 'Portfolio Enhancements',
    description: 'Adding a blog section and interactive coding playground to this website.',
    icon: <Sparkles className="text-purple-400" />,
    tags: ['React', 'Tailwind', 'Framer Motion']
  },
  {
    title: 'Beginner AI Chatbot',
    description: 'A simple rule-based chatbot to help students with common CSE queries.',
    icon: <Rocket className="text-emerald-400" />,
    tags: ['Python', 'NLP Basics']
  }
];

export default function FutureProjects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-blue-500">04.</span> Future Ambitions
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Projects I'm excited to build as I grow my skills.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {futureProjects.map((project, idx) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl group hover:border-blue-500/30 transition-all"
            >
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {project.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-white/5 rounded text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
