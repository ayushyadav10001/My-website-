import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, Clock } from 'lucide-react';

const journey = [
  {
    title: 'Completed Topics',
    icon: <CheckCircle2 className="text-emerald-500" />,
    items: [
      'Basics of C programming',
      'Simple input/output programs',
      'Basic logic building & Flowcharts'
    ]
  },
  {
    title: 'Currently Learning',
    icon: <Clock className="text-blue-500 animate-pulse" />,
    items: [
      'Programming fundamentals',
      'Control structures (If-Else, Loops)',
      'Basic algorithms & Problem solving'
    ]
  },
  {
    title: 'Monthly Goals',
    icon: <BookOpen className="text-purple-500" />,
    items: [
      'Mastering Arrays in C',
      'Introduction to Python syntax',
      'Building a simple CLI calculator'
    ]
  }
];

export default function Journey() {
  return (
    <section id="journey" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-blue-500">03.</span> Learning Journey
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Documenting my progress as I navigate the world of Computer Science.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {journey.map((section, idx) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {section.icon}
              </div>
              
              <div className="flex items-center gap-3 mb-8">
                {section.icon}
                <h3 className="text-xl font-bold">{section.title}</h3>
              </div>
              
              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-400">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
