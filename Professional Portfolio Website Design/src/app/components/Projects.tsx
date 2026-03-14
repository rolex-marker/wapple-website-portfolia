import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Financial Analytics system',
    description: 'Real-time financial data visualization and reporting tool for investment firms with advanced charting capabilities.',
    category: 'Data Analytics',
    technologies: ['FastAPI', 'React', 'D3.js' , 'Redis'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    link: 'https://www.prophix.com/lp/smarter-financial-analysis-in-less-time',
  },
  {
    title: 'AI-Powered CRM',
    description: 'Customer relationship management system with machine learning-driven insights and automated workflows.',
    category: 'SaaS Platform',
    technologies: ['Next.js', 'Python', 'TensorFlow', 'GCP'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    link: 'https://www.pipedrive.com/en/features/ai-sales-assistant',
  },
  {
    title: 'Global E-Commerce Platform',
    description: 'A comprehensive multi-vendor marketplace with advanced inventory management, payment processing, and real-time analytics.',
    category: 'Web Application',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&q=80',
    link: 'https://titandxp.com/lp/portals',
  },
  {
    title: 'Healthcare Management System',
    description: 'HIPAA-compliant patient management platform with appointment scheduling, telemedicine, and electronic health records.',
    category: 'Enterprise Software',
    technologies: ['Vue.js', 'Python', 'MongoDB', 'Docker'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    link: 'https://www.yodeck.com/digital-signage/healthcare',
  },
  {
    title: 'Mobile Fitness App',
    description: 'Cross-platform fitness tracking application with workout plans, nutrition tracking, and social features.',
    category: 'Mobile App',
    technologies: ['React Native', 'Firebase', 'GraphQL'],
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    link: 'https://spotify-profile.herokuapp.com/',
  },
  {
    title: 'Supply Chain Management',
    description: 'End-to-end supply chain visibility platform with IoT integration, predictive analytics, and automation.',
    category: 'Enterprise Software',
    technologies: ['Angular', 'Java', 'Kafka', 'Kubernetes'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    link: 'https://remira.com/de/lieferantenmanagement-software',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-gray-900">Featured Projects</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A selection of successful projects we've delivered for clients across various industries
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-amber-100 to-yellow-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-3 text-gray-900 group-hover:text-amber-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-amber-50 text-amber-700 px-3 py-1 rounded-lg text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors group/link"
                >
                  <span>View Project</span>
                  <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center space-x-2 bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl group">
            <span>View All Projects</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
