import { GraduationCap, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Education = () => {
  const modules = [
    'Human Anatomy & Physiology', 'Medical Instrumentation', 'Biomedical Electronics',
    'Biomedical Signal Processing', 'Image Processing Systems', 'Clinical Engineering',
    'Biomechanics & Biomaterials', 'Microprocessors & Controllers', 'Biochemistry',
    'Environmental & Public Health', 'Web Development', 'Networking Fundamentals',
  ];

  const degrees = [
    {
      type: "Bachelor's Degree",
      title: "Health Sciences (Hons) – Biomedical Technology",
      inst: "Gampaha Wickramarachchi University",
      period: "2022 - Present",
      icon: <GraduationCap className="w-8 h-8 text-white" />,
      gradient: "from-[#00d2ff] via-[#3a7bd5] to-[#00d2ff]",
      glow: "shadow-blue-500/20",
    },
    {
      type: "Diploma",
      title: "Information Technology",
      inst: "ICBT Campus",
      period: "Completed",
      icon: <BookOpen className="w-8 h-8 text-white" />,
      gradient: "from-[#11998e] via-[#38ef7d] to-[#11998e]",
      glow: "shadow-teal-500/20",
    },
    {
      type: "Diploma",
      title: "English",
      inst: "Non-Formal Resource Center",
      period: "Completed",
      icon: <Award className="w-8 h-8 text-white" />,
      gradient: "from-[#fc466b] via-[#3f5efb] to-[#fc466b]",
      glow: "shadow-purple-500/20",
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#fafafa] dark:bg-[#0f172a] transition-colors duration-500">

      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-teal-500/10 dark:bg-teal-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 bg-teal-50 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800 rounded-full">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">My Journey</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-gray-900 dark:text-white">Educational </span>
            <span className="bg-gradient-to-r from-teal-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent animate-text-shimmer bg-[length:200%_auto]">
              Pathway
            </span>
          </h2>
          <div className="h-2 w-32 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full shadow-lg shadow-teal-500/20"></div>
        </motion.div>

        {/* Degree Cards */}
        <div className="grid lg:grid-cols-3 gap-10 mb-24">
          {degrees.map((edu, idx) => (
            <motion.div
              key={idx}
              className={`relative group bg-white dark:bg-gray-800/50 backdrop-blur-xl p-10 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-2xl ${edu.glow} cursor-pointer overflow-hidden`}
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
              }}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Mouse-follow radial gradient */}
              <div
                className="absolute inset-0 rounded-[2.5rem] pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(0,255,200,0.15), transparent 70%)',
                  transition: 'background 0.1s',
                }}
              />

              {/* Floating gradient blobs */}
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${edu.gradient} opacity-20 blur-3xl animate-[float_6s_ease-in-out_infinite]`}></div>
              <div className={`absolute -bottom-12 -left-10 w-24 h-24 rounded-full bg-gradient-to-tr ${edu.gradient} opacity-15 blur-2xl animate-[float_8s_ease-in-out_infinite_reverse]`}></div>

              {/* Icon */}
              <div className={`relative z-10 w-20 h-20 bg-gradient-to-br ${edu.gradient} rounded-3xl flex items-center justify-center mb-8 shadow-xl transform group-hover:rotate-6 transition-transform duration-300`}>
                {edu.icon}
              </div>

              {/* Text */}
              <div className="space-y-4 relative z-10">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">{edu.type}</span>
                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white leading-tight">{edu.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 font-medium">{edu.inst}</p>
                <div className="pt-6 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-400">{edu.period}</span>
                  <div className={`w-8 h-1 bg-gradient-to-r ${edu.gradient} rounded-full`}></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modules */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-blue-600 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative bg-white dark:bg-gray-900 rounded-[3rem] p-8 md:p-16 border border-gray-100 dark:border-gray-800 shadow-3xl">
            <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
              <div className="p-4 bg-teal-100 dark:bg-teal-900/30 rounded-2xl">
                <CheckCircle2 className="w-10 h-10 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Academic Modules</h3>
                <p className="text-teal-600 font-bold">Biomedical & Tech Specialized Courses</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="group/item flex items-center gap-4 p-5 bg-gray-50 dark:bg-gray-800/40 rounded-2xl border border-transparent hover:border-teal-500/30 hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 shadow-sm hover:shadow-xl"
                >
                  <div className="w-3 h-3 rounded-full bg-gradient-to-tr from-teal-400 to-blue-500 group-hover/item:animate-ping"></div>
                  <span className="text-gray-700 dark:text-gray-300 font-bold group-hover/item:text-teal-600 dark:group-hover/item:text-teal-400 transition-colors">
                    {module}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
