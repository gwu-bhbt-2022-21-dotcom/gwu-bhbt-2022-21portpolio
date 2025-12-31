import { useEffect, useRef, useState } from 'react';
import { Activity, Code, Database, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

interface Skill {
  name: string;
  percentage: number;
  category: string;
}

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skills: Skill[] = [
    { name: 'HTML5', percentage: 95, category: 'web' },
    { name: 'CSS3 / Tailwind', percentage: 90, category: 'web' },
    { name: 'JavaScript (ES6+)', percentage: 75, category: 'web' },
    { name: 'React.js', percentage: 70, category: 'web' },
    { name: 'ECG/EEG/EMG Theory', percentage: 85, category: 'biomedical' },
    { name: 'Patient Monitoring Systems', percentage: 80, category: 'biomedical' },
    { name: 'Biomedical Sensors', percentage: 85, category: 'biomedical' },
    { name: 'Medical Imaging', percentage: 75, category: 'biomedical' },
    { name: 'Arduino Systems', percentage: 80, category: 'embedded' },
    { name: 'MATLAB', percentage: 70, category: 'embedded' },
    { name: 'Signal Processing', percentage: 75, category: 'embedded' },
    { name: 'MS Office Suite', percentage: 95, category: 'other' },
    { name: 'Technical Writing', percentage: 85, category: 'other' },
    { name: 'Research Skills', percentage: 80, category: 'other' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const categories = [
    { name: 'Web Development', icon: Code, color: 'from-teal-500 to-cyan-500', filter: 'web' },
    { name: 'Biomedical Skills', icon: Activity, color: 'from-blue-500 to-teal-500', filter: 'biomedical' },
    { name: 'Embedded Systems', icon: Cpu, color: 'from-cyan-500 to-blue-500', filter: 'embedded' },
    { name: 'Other Skills', icon: Database, color: 'from-teal-500 to-green-500', filter: 'other' },
  ];

  const languages = [
    { name: 'Tamil', percentage: 100 },
    { name: 'Sinhala', percentage: 100 },
    { name: 'English', percentage: 90 },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
          Technical Skills
        </h2>

        {/* Skill Categories */}
        <div className="grid gap-12 mb-16">
          {categories.map((category) => (
            <motion.div
              key={category.filter}
              className="group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 bg-gradient-to-r ${category.color} rounded-lg shadow-lg transform group-hover:scale-110 transition-all duration-300`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                  {category.name}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {skills
                  .filter((skill) => skill.category === category.filter)
                  .map((skill, index) => (
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden"
                      onMouseMove={(e) => {
                        const card = e.currentTarget;
                        const rect = card.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        card.style.setProperty('--mouse-x', `${x}px`);
                        card.style.setProperty('--mouse-y', `${y}px`);
                      }}
                    >
                      <div
                        className="absolute inset-0 pointer-events-none rounded-xl bg-gradient-to-r from-teal-400 to-cyan-500 opacity-20 blur-[80px] group-hover:opacity-30 transition-all duration-300"
                        style={{
                          background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(0,255,200,0.2), transparent 70%)',
                        }}
                      ></div>
                      <div className="relative z-10">
                        <div className="flex justify-between items-center mb-3">
                          <span className="font-semibold text-gray-800 dark:text-white">{skill.name}</span>
                          <span className="text-teal-600 dark:text-teal-400 font-bold">{skill.percentage}%</span>
                        </div>
                        <div className="relative h-3 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                          <div
                            className={`absolute top-0 left-0 h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: isVisible ? `${skill.percentage}%` : '0%' }}
                          >
                            <div className="absolute inset-0 bg-white opacity-20 animate-shimmer"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages Section */}
        <h3 className="text-3xl font-bold text-center mb-10 text-gray-800 dark:text-white">Languages</h3>
        <div className="flex justify-center gap-12 flex-wrap">
          {languages.map((lang, idx) => (
            <div key={idx} className="relative w-40 h-40">
              <svg className="w-full h-full rotate-[270deg]">
                <defs>
                  <linearGradient id={`grad-${idx}`} gradientTransform="rotate(90)">
                    <stop offset="0%" stopColor="#ff0000" className="animate-gradient-shift" />
                    <stop offset="50%" stopColor="#00ff00" className="animate-gradient-shift delay-500" />
                    <stop offset="100%" stopColor="#0000ff" className="animate-gradient-shift delay-1000" />
                  </linearGradient>
                </defs>
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  className="stroke-gray-300 dark:stroke-gray-600"
                  strokeWidth="12"
                  fill="none"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  strokeWidth="12"
                  fill="none"
                  stroke={`url(#grad-${idx})`}
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 70}
                  strokeDashoffset={isVisible ? (2 * Math.PI * 70 * (1 - lang.percentage / 100)) : 2 * Math.PI * 70}
                  initial={{ strokeDashoffset: 2 * Math.PI * 70 }}
                  animate={{ strokeDashoffset: isVisible ? (2 * Math.PI * 70 * (1 - lang.percentage / 100)) : 2 * Math.PI * 70 }}
                  transition={{ duration: 1.5, delay: idx * 0.2 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-gray-800 dark:text-white">{lang.percentage}%</span>
                <span className="text-gray-600 dark:text-gray-400 mt-1">{lang.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Gradient Animation CSS */}
        <style>{`
          .animate-gradient-shift {
            animation: gradientShift 3s ease infinite;
          }
          @keyframes gradientShift {
            0% { stop-color: #ff0000; }
            25% { stop-color: #00ff00; }
            50% { stop-color: #0000ff; }
            75% { stop-color: #ff00ff; }
            100% { stop-color: #ff0000; }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Skills;
