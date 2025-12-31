import { Mail, Phone, MapPin, Instagram, Send, Github, Linkedin, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: 'gwu-bhbt-2022-21@gwu.ac.lk',
      href: 'mailto:gwu-bhbt-2022-21@gwu.ac.lk',
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+94 76 434 5662',
      href: 'tel:+94764345662',
      gradient: 'from-blue-500 to-teal-500',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: '34, Mahadangahawatta, Uluvitike, Galle, Sri Lanka',
      href: '',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@aishaaish472',
      href: 'https://www.instagram.com/aishaaish472',
      gradient: 'from-pink-500 to-orange-500',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@aishaaish',
      href: 'https://github.com',
      gradient: 'from-gray-700 to-black',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'aishaaish',
      href: 'https://www.linkedin.com',
      gradient: 'from-blue-700 to-blue-500',
    },
    {
      icon: Facebook,
      label: 'Facebook',
      value: 'aishaaish',
      href: 'https://www.facebook.com',
      gradient: 'from-blue-600 to-blue-400',
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent animate-text-shimmer bg-[length:200%_auto]">
          Let's Work Together
        </h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-6">
            {contacts.map((contact, idx) => (
              <motion.a
                key={idx}
                href={contact.href || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-xl overflow-hidden p-4 cursor-pointer"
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
                <div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(0,255,200,0.15), transparent 70%)',
                    transition: 'background 0.1s',
                  }}
                />
                <div
                  className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${contact.gradient} opacity-20 blur-3xl animate-[float_6s_ease-in-out_infinite]`}
                ></div>
                <div
                  className={`absolute -bottom-10 -left-12 w-24 h-24 rounded-full bg-gradient-to-tr ${contact.gradient} opacity-15 blur-2xl animate-[float_8s_ease-in-out_infinite_reverse]`}
                ></div>

                <div className="flex items-start gap-4 relative z-10 p-4 bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div
                    className={`p-3 bg-gradient-to-r ${contact.gradient} rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">{contact.label}</p>
                    <p className="text-gray-600 dark:text-gray-300">{contact.value}</p>
                  </div>
                </div>
              </motion.a>
            ))}

            <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-8 rounded-xl shadow-lg text-white">
              <h3 className="text-xl font-bold mb-4">Services & Interests</h3>
              <ul className="space-y-2">
                {['Biomedical Internships', 'Research Assistance', 'Web Development Projects', 'Academic Collaborations'].map((service, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Send a Message</h3>
            <form className="space-y-6">
              {['Your Name', 'Email Address', 'Subject'].map((label, i) => (
                <div key={i}>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{label}</label>
                  <input
                    type={i === 1 ? 'email' : 'text'}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                    placeholder={label === 'Your Name' ? 'Enter your name' : label === 'Email Address' ? 'your.email@example.com' : 'What is this about?'}
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
      `}</style>
    </section>
  );
};

export default Contact;
