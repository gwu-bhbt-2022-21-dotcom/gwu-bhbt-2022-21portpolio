import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: 'Quick Links',
      links: ['About', 'Education', 'Skills', 'Projects'],
    },
    {
      title: 'Connect',
      links: ['Contact', 'Email', 'Instagram'],
    },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              I. F. Aayisha
            </h3>
            <p className="text-gray-400 mb-4">
              Biomedical Technology Undergraduate passionate about bridging medicine, engineering,
              and technology to create smarter healthcare solutions.
            </p>
            <p className="text-gray-500 text-sm">
              Gampaha Wickramarachchi University of Indigenous Medicine
            </p>
          </div>

          {sections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4 text-teal-400">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-center md:text-left">
            © {currentYear} I. F. Aayisha - Biomedical Technology. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>for Healthcare Innovation</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
