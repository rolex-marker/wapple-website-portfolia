import { Monitor, Smartphone, Server, Cpu, Palette, Settings } from 'lucide-react';

const services = [
  {
    icon: Settings,
    title: 'AI software development',
    description: 'Custom AI solutions, including machine learning models, natural language processing, and intelligent automation to enhance your applications.',
  },
  {
    icon: Monitor,
    title: 'Web Application Development',
    description: 'Modern, responsive web applications built with React, Vue, Angular, and other cutting-edge frameworks.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android using React Native and Flutter.',
  },
  {
    icon: Server,
    title: 'Backend Systems & APIs',
    description: 'Scalable server-side applications, RESTful APIs, and microservices architectures using Node.js, Python, and Java.',
  },
  {
    icon: Cpu,
    title: 'Automation Tools',
    description: 'Custom automation solutions, workflow optimization, and process digitization to increase efficiency.',
  },
  {
    icon: Palette,
    title: 'UI Implementation',
    description: 'Pixel-perfect implementation of designs, ensuring beautiful and intuitive user experiences.',
  },

];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-gray-900">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive software development services tailored to meet the diverse needs of modern businesses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
