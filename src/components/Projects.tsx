import { Hand, Activity, Zap, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      icon: Hand,
      title: '3D Prosthetic Hand Design',
      type: 'Group Project',
      description:
        'Designed a 3D prosthetic hand model focusing on anatomical accuracy, joint movement, and ergonomic design to simulate basic gripping and finger motion.',
      tools: 'SolidWorks / Fusion 360 / AutoCAD / Blender',
      relevance:
        'Supports rehabilitation engineering by enabling low-cost, customizable prosthetic solutions.',
      learnings: [
        'Human hand anatomy and biomechanics',
        'Prosthetic device design principles',
        'Ergonomic and functional design',
        'Team collaboration',
      ],
      gradient: 'from-teal-500 via-cyan-500 to-blue-500',
    },
    {
      icon: Activity,
      title: 'EMG System Using Arduino',
      type: 'Mini Project',
      description:
        'Developed an Electromyography system to measure muscle electrical activity using surface electrodes and Arduino for signal acquisition and display.',
      tools: 'Arduino Uno, EMG Sensor Module, Arduino IDE',
      relevance:
        'Used in muscle disorder diagnosis, rehabilitation systems, and human–machine interfaces.',
      learnings: [
        'EMG signal generation and measurement',
        'Sensor interfacing',
        'Analog signal processing',
        'Applications in prosthetic control',
      ],
      gradient: 'from-blue-500 via-teal-500 to-green-500',
    },
    {
      icon: Zap,
      title: 'Op-Amp Signal Conditioning',
      type: 'Mini Project',
      description:
        'Designed and tested Op-Amp circuits to amplify and filter weak biomedical signals prior to digital processing.',
      tools: 'LM358 / LM741, Breadboard, CRO, Multimeter',
      relevance:
        'Essential component in ECG, EEG, and EMG systems for accurate signal acquisition.',
      learnings: [
        'Operational amplifier theory',
        'Signal amplification techniques',
        'Noise filtering methods',
        'Circuit testing and troubleshooting',
      ],
      gradient: 'from-cyan-500 via-blue-500 to-teal-500',
    },
    {
      icon: Heart,
      title: 'Pulse & SpO₂ Monitoring',
      type: 'Mini Project',
      description:
        'Built a non-invasive pulse rate and oxygen saturation monitoring system using optical sensors and Arduino.',
      tools: 'Arduino, MAX30100/MAX30102, OLED Display',
      relevance:
        'Widely used in ICUs, wearable health devices, and remote patient monitoring systems.',
      learnings: [
        'Photoplethysmography principles',
        'Optical sensor interfacing',
        'Real-time data processing',
        'Healthcare device design',
      ],
      gradient: 'from-teal-500 via-green-500 to-lime-400',
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent animate-text-shimmer bg-[length:200%_auto]">
          ProJects & Academic Work
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="group relative bg-white dark:bg-gray-800/50 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden cursor-pointer p-6"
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
              {/* Mouse-follow gradient */}
              <div
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(0,255,200,0.15), transparent 70%)',
                  transition: 'background 0.1s',
                }}
              />

              {/* Floating blobs */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${project.gradient} opacity-20 blur-3xl animate-[float_6s_ease-in-out_infinite]`}></div>
              <div className={`absolute -bottom-10 -left-12 w-24 h-24 rounded-full bg-gradient-to-tr ${project.gradient} opacity-15 blur-2xl animate-[float_8s_ease-in-out_infinite_reverse]`}></div>

              {/* Icon & title */}
              <div className="flex items-start gap-4 mb-4 relative z-10">
                <div className={`p-4 bg-gradient-to-br ${project.gradient} rounded-lg shadow-xl transform group-hover:rotate-6 transition-transform duration-300`}>
                  <project.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{project.title}</h3>
                  <span className="text-sm text-teal-600 dark:text-teal-400 font-semibold">{project.type}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 dark:text-gray-300 mb-4 relative z-10">{project.description}</p>

              {/* Tools */}
              <div className="mb-4 relative z-10">
                <p className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Tools Used:</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{project.tools}</p>
              </div>

              {/* Relevance */}
              <div className="mb-4 relative z-10">
                <p className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Biomedical Relevance:</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{project.relevance}</p>
              </div>

              {/* Key Learnings */}
              <div className="relative z-10">
                <p className="text-sm font-semibold text-gray-800 dark:text-white mb-1">Key Learnings:</p>
                <ul className="space-y-1">
                  {project.learnings.map((learning, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-1.5 flex-shrink-0 animate-pulse"></div>
                      <span>{learning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating animation */}
      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
      `}</style>
    </section>
  );
};

export default Projects;
