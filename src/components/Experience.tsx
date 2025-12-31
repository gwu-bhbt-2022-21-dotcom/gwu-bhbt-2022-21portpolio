import { FlaskConical, Microscope, Stethoscope, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      icon: FlaskConical,
      title: 'Laboratory Training',
      description: 'Hands-on experience with biomedical sensors, circuits, and instrumentation experiments',
      items: [
        'Biomedical sensor calibration',
        'Signal acquisition and analysis',
        'Circuit design and testing',
      ],
      gradient: 'from-[#00d2ff] via-[#3a7bd5] to-[#00d2ff]',
    },
    {
      icon: Stethoscope,
      title: 'Clinical Equipment',
      description: 'Exposure to clinical equipment handling and patient monitoring systems',
      items: [
        'ECG/EEG/EMG systems',
        'Patient monitoring devices',
        'Medical imaging basics',
      ],
      gradient: 'from-[#11998e] via-[#38ef7d] to-[#11998e]',
    },
    {
      icon: Microscope,
      title: 'Research & Analysis',
      description: 'Academic research experience with systematic literature reviews',
      items: [
        'PubMed & Google Scholar',
        'Technical report writing',
        'Data analysis with MATLAB',
      ],
      gradient: 'from-[#fc466b] via-[#3f5efb] to-[#fc466b]',
    },
    {
      icon: ShieldCheck,
      title: 'Safety & Standards',
      description: 'Training in medical equipment safety and ethical practices',
      items: [
        'Biomedical safety protocols',
        'Equipment calibration standards',
        'Hospital workflow understanding',
      ],
      gradient: 'from-[#f7971e] via-[#ffd200] to-[#f7971e]',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
          Practical Training & Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`group relative bg-white dark:bg-gray-800/50 backdrop-blur-xl p-8 rounded-xl shadow-2xl cursor-pointer overflow-hidden`}
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
              }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Mouse-follow gradient overlay */}
              <div
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(0,255,200,0.15), transparent 70%)',
                  transition: 'background 0.1s',
                }}
              />

              {/* Floating gradient blobs */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${exp.gradient} opacity-20 blur-3xl animate-[float_6s_ease-in-out_infinite]`}></div>
              <div className={`absolute -bottom-10 -left-12 w-24 h-24 rounded-full bg-gradient-to-tr ${exp.gradient} opacity-15 blur-2xl animate-[float_8s_ease-in-out_infinite_reverse]`}></div>

              {/* Icon and title */}
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className={`p-4 bg-gradient-to-br ${exp.gradient} rounded-lg shadow-xl transform group-hover:rotate-6 transition-transform duration-300`}>
                  <exp.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{exp.title}</h3>
              </div>

              {/* Description */}
              <p className="text-gray-700 dark:text-gray-300 mb-4 relative z-10">{exp.description}</p>

              {/* List items */}
              <ul className="space-y-2 relative z-10">
                {exp.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-gradient-to-r from-teal-500 to-cyan-500 animate-pulse"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Career Objective */}
        <div className="mt-12 bg-gradient-to-r from-teal-600 to-cyan-600 p-8 rounded-xl shadow-2xl text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Career Objective</h3>
          <p className="text-lg max-w-4xl mx-auto">
            To pursue a career in hospital biomedical departments, medical device industries, or
            biomedical research, where I can apply engineering principles and biomedical knowledge
            to develop, maintain, and improve healthcare technologies.
          </p>
        </div>
      </div>

      {/* Floating animation CSS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
      `}</style>
    </section>
  );
};

export default Experience;
