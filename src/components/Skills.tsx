import { motion } from 'motion/react';
import { Code2, Brain, Wrench } from 'lucide-react';

const skills = {
  technical: [
    { name: 'C Programming', level: 40, status: 'Beginner' },
    { name: 'Python', level: 20, status: 'Learning' },
    { name: 'HTML & CSS', level: 35, status: 'Basics' },
  ],
  concepts: [
    { name: 'Problem Solving', level: 50 },
    { name: 'Logical Thinking', level: 60 },
    { name: 'Data Structures', level: 15, status: 'Learning Phase' },
  ],
  tools: ['VS Code', 'Git (Beginner)', 'Terminal']
};

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-blue-500">02.</span> My Skillset
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            The building blocks of my developer journey. I'm constantly expanding this list.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <Code2 size={24} />
              </div>
              <h3 className="text-xl font-bold">Technical</h3>
            </div>
            <div className="space-y-6">
              {skills.technical.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-blue-400">{skill.status}</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-blue-600 to-blue-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Core Concepts */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                <Brain size={24} />
              </div>
              <h3 className="text-xl font-bold">Core Concepts</h3>
            </div>
            <div className="space-y-6">
              {skills.concepts.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-slate-300">{skill.name}</span>
                    {skill.status && <span className="text-purple-400">{skill.status}</span>}
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Tools */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                <Wrench size={24} />
              </div>
              <h3 className="text-xl font-bold">Tools</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.tools.map((tool) => (
                <span key={tool} className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-300">
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
