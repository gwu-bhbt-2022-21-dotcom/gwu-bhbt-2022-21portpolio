import { Award, BookOpen, ShieldCheck, Microscope } from 'lucide-react';
import { motion } from 'framer-motion';

const Certifications = () => {
  const items = [
    {
      icon: Award,
      title: 'Biomedical Technology Workshops',
      description: 'Advanced workshops on modern biomedical instruments and healthcare technology',
      gradient: 'from-teal-400 via-cyan-400 to-blue-400',
    },
    {
      icon: BookOpen,
      title: 'Medical Equipment Handling',
      description: 'Comprehensive training sessions on clinical equipment operation and maintenance',
      gradient: 'from-purple-400 via-pink-400 to-red-400',
    },
    {
      icon: ShieldCheck,
      title: 'Safety & Electrical Standards',
      description: 'Laboratory safety protocols and electrical safety training for medical devices',
      gradient: 'from-green-400 via-lime-400 to-yellow-400',
    },
    {
      icon: Microscope,
      title: 'Research & Academic Activities',
      description: 'Seminars, field visits, and poster presentations on biomedical topics',
      gradient: 'from-blue-400 via-indigo-400 to-purple-400',
    },
  ];

  const activities = [
    'Field Visit: Nanotechnology Industry',
    'Seminar: Web-Based Patient Monitoring System',
    'Poster Presentation: Nucleic Acids and Genetic Information',
    'Laboratory Safety Training',
    'Online Technical Learning (Ongoing)',
  ];

  return (
    <section id="certifications" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent animate-text-shimmer bg-[length:200%_auto]">
          Certifications & Workshops
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              className="group relative bg-white dark:bg-gray-800/50 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden p-8 cursor-pointer"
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
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${item.gradient} opacity-20 blur-3xl animate-[float_6s_ease-in-out_infinite]`}></div>
              <div className={`absolute -bottom-10 -left-12 w-24 h-24 rounded-full bg-gradient-to-tr ${item.gradient} opacity-15 blur-2xl animate-[float_8s_ease-in-out_infinite_reverse]`}></div>

              {/* Icon & title */}
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className={`p-4 bg-gradient-to-br ${item.gradient} rounded-lg shadow-xl transform group-hover:rotate-12 transition-transform duration-300`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{item.title}</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 relative z-10">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Activities Section */}
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-xl shadow-lg relative overflow-hidden">
          <h3 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
            Academic Activities & Seminars
          </h3>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {activities.map((activity, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-white dark:bg-gray-700 rounded-lg hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-2 h-2 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mt-2 flex-shrink-0 animate-pulse"></div>
                <span className="text-gray-700 dark:text-gray-300">{activity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Research Interests */}
        <div className="mt-12 bg-gradient-to-r from-teal-600 to-cyan-600 p-8 rounded-xl shadow-2xl text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Research Interests</h3>
          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {[
              'Biomedical Signals & Instrumentation',
              'Rehabilitation & Assistive Technology',
              'Biomaterials & Tissue Engineering',
              'Biosensors & Diagnostic Devices',
              'Embedded & IoT Medical Devices',
              'Medical Imaging & AI Applications',
            ].map((topic, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">{topic}</div>
            ))}
          </div>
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

export default Certifications;
