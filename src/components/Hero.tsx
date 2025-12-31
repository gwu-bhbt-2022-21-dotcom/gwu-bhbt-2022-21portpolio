import { Download, MapPin, Phone, Sparkles, Activity, GraduationCap, Microscope, Rocket, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-teal-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-500 pt-28 pb-16"
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.25, 1], rotate: [0, 180, 0], x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-10 -left-10 w-[600px] h-[600px] bg-teal-400/10 dark:bg-teal-500/20 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], y: [0, -60, 0], x: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute -bottom-20 -right-10 w-[500px] h-[500px] bg-blue-400/10 dark:bg-blue-600/20 rounded-full blur-[120px]"
        />
        {/* Tech Dot Grid */}
        <div
          className="absolute inset-0 opacity-[0.08] dark:opacity-[0.03]"
          style={{ backgroundImage: `radial-gradient(#0d9488 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          {/* Left: Text & CTA */}
          <div className="flex-1 text-center lg:text-left space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 bg-teal-50 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800 rounded-full shadow-sm">
               
                <span className="text-xs font-black uppercase tracking-widest text-teal-700 dark:text-teal-400">
                  Welcome to my Portfolio
                </span>
              </div>

              <h1 className="text-5xl lg:text-8xl font-black tracking-tighter leading-none mb-6">
                <span className="text-gray-900 dark:text-white block">IMTIYAS FATHIMA</span>
                <span className="bg-gradient-to-r from-teal-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-[text-shimmer_3s_linear_infinite]">
                  AAYISHA
                </span>
              </h1>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="h-[3px] w-16 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"></div>
                <p className="text-xl md:text-3xl font-bold text-gray-700 dark:text-gray-300">
                  Biomedical Technology <span className="text-teal-600">Undergraduate</span>
                </p>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 border-l-4 border-teal-500 pl-8 italic bg-white/40 dark:bg-gray-800/20 py-4 backdrop-blur-sm rounded-r-2xl"
            >
              "Bridging medicine, engineering, and technology to create smarter healthcare solutions."
            </motion.p>

            {/* Quick Info */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
              {[{ icon: MapPin, text: 'Galle, Sri Lanka' }, { icon: Phone, text: '076 434 5662' }].map((pill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-gray-800 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 hover:border-teal-500 transition-colors group"
                >
                  <pill.icon className="w-4 h-4 text-teal-600 group-hover:scale-125 transition-transform" />
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{pill.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-2xl font-black shadow-2xl shadow-teal-500/30 flex items-center gap-3"
              >
                <Download className="w-5 h-5" /> Download CV
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-100 dark:border-gray-700 rounded-2xl font-black shadow-xl hover:border-teal-500 transition-all flex items-center gap-3"
              >
                Contact Me <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="flex-1 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-80 h-80 lg:w-[500px] lg:h-[500px]"
            >
              <div className="absolute inset-0 border-[20px] border-teal-500/5 dark:border-teal-500/10 rounded-[3rem] animate-[spin_30s_linear_infinite]"></div>
              <div className="absolute -inset-8 border-2 border-dashed border-blue-400/30 rounded-full animate-[spin_20s_linear_infinite_reverse]"></div>

              <div className="relative w-full h-full rounded-[4rem] overflow-hidden border-[12px] border-white dark:border-gray-800 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] z-10 transform -rotate-3 hover:rotate-0 transition-transform duration-700">
                <img
                  src="https://img.freepik.com/free-photo/young-attractive-woman-modern-office-desk-working-with-laptop-thinking-about-something_1258-104524.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="Aayisha"
                  className="w-full h-full object-cover scale-110 hover:scale-125 transition-transform duration-1000"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Cards with dynamic gradient hover */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: 'Academic Focus', desc: 'B.Health Sciences (Hons) – Biomedical Technology Undergraduate', icon: <GraduationCap />, gradient: 'from-teal-400 via-teal-500 to-teal-600' },
            { title: 'Specialization', desc: 'Medical Devices, Signal Processing & Rehabilitation Tech', icon: <Microscope />, gradient: 'from-blue-400 via-blue-500 to-blue-600' },
            { title: 'Future Vision', desc: 'Advancing healthcare through innovative device engineering', icon: <Rocket />, gradient: 'from-cyan-400 via-cyan-500 to-cyan-600' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="relative p-10 bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-xl overflow-hidden cursor-pointer group"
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
              {/* Mouse reactive gradient */}
              <div
                className="absolute inset-0 rounded-[2.5rem] pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(0,255,200,0.25), transparent 70%)',
                  transition: 'background 0.1s',
                }}
              />

              {/* Floating gradient blobs */}
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${item.gradient} opacity-20 blur-3xl animate-[float_6s_ease-in-out_infinite]`}></div>
              <div className={`absolute -bottom-12 -left-10 w-24 h-24 rounded-full bg-gradient-to-tr ${item.gradient} opacity-15 blur-2xl animate-[float_8s_ease-in-out_infinite_reverse]`}></div>

              {/* Icon */}
              <div className={`relative z-10 w-16 h-16 bg-gradient-to-br ${item.gradient} text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg`}>
                {item.icon}
              </div>

              {/* Text */}
              <h3 className="relative z-10 text-2xl font-black mb-4 text-gray-900 dark:text-white tracking-tight">{item.title}</h3>
              <p className="relative z-10 text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
