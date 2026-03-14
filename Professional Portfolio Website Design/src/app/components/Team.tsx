import { Linkedin, Github, Mail } from 'lucide-react';
import gigabrain from "../../assets/gigabrain.png";
import Tau from "../../assets/Tau.jpg";

const teamMembers = [
  {
    name: 'Taurai. M',
    role: 'AI/Web3.0 Developer',
    expertise: 'Langchain, web-3, React Native, Flutter, iOS, Android',
    image: Tau,
    linkedin: 'https://www.linkedin.com/in/technicalwritertau/',
    github: 'https://github.com/rusiqe',
  },
  {
    name: 'Franck Kongue Wankam',
    role: 'Full stack developer',
    expertise: 'Python, Microservices, DevOps, Database Design',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    linkedin: 'https://ca.linkedin.com/in/franck-kongue',
    github: 'https://github.com/francker',
  },
  {
    name: 'Deng WeiLe',
    role: 'Senior Blockchain Engineer && Full-Stack engineer',
    expertise: 'web-3, Node.js, AWS, System Architecture',
    image: gigabrain,
    linkedin: 'https://www.linkedin.com/in/artur-abdusametov-ws0505/',
    github: 'https://github.com/Deng',
  },
];

export function Team() {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-gray-900">Meet Our Team</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Talented professionals from around the world, united by passion for creating exceptional software
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-white to-yellow-50/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-amber-100 to-yellow-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-1 text-gray-900">{member.name}</h3>
                <p className="text-amber-600 mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {member.expertise}
                </p>
                <div className="flex items-center space-x-3">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-gray-100 hover:bg-amber-100 rounded-lg flex items-center justify-center transition-colors group/icon"
                  >
                    <Linkedin className="w-4 h-4 text-gray-600 group-hover/icon:text-amber-600" />
                  </a>
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-gray-100 hover:bg-amber-100 rounded-lg flex items-center justify-center transition-colors group/icon"
                  >
                    <Github className="w-4 h-4 text-gray-600 group-hover/icon:text-amber-600" />
                  </a>
                  <a
                    href="mailto:team@devmatrix.com"
                    className="w-9 h-9 bg-gray-100 hover:bg-amber-100 rounded-lg flex items-center justify-center transition-colors group/icon"
                  >
                    <Mail className="w-4 h-4 text-gray-600 group-hover/icon:text-amber-600" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
