import { MessageSquare, FileSearch, Code, Rocket } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Requirement Discussion',
    description: 'We begin by understanding your business needs, goals, and technical requirements through detailed consultation.',
  },
  {
    icon: FileSearch,
    title: 'Project Planning',
    description: 'Our team creates a comprehensive project plan with clear milestones, timelines, and deliverables.',
  },
  {
    icon: Code,
    title: 'Development & Testing',
    description: 'We build your solution using agile methodology with continuous testing and quality assurance throughout.',
  },
  {
    icon: Rocket,
    title: 'Delivery & Support',
    description: 'After deployment, we provide training, documentation, and ongoing technical support to ensure success.',
  },
];

export function WorkProcess() {
  return (
    <section id="process" className="py-20 bg-gradient-to-b from-white to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-gray-900">Our Work Process</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A proven, collaborative approach that ensures project success from concept to deployment
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-semibold text-lg">{index + 1}</span>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl flex items-center justify-center mb-6 mt-4">
                  <step.icon className="w-8 h-8 text-amber-600" />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>

              {/* Connector Line (hidden on last item and on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/3 -right-4 w-8 h-0.5 bg-gradient-to-r from-amber-300 to-yellow-300"></div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="mb-4 text-gray-900">Transparent, Collaborative Development</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Throughout the entire process, we maintain open communication channels, provide regular progress updates,
              and incorporate your feedback at every stage. Our goal is to deliver software that not only meets your
              technical requirements but exceeds your business expectations.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Agile Methodology</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Regular Updates</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Quality Assurance</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Post-Launch Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
