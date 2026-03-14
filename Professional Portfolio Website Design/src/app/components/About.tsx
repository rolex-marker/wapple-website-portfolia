import { Globe, Users, Award, Clock } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-gray-900">About Our Team</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are a distributed team of expert developers united by a commitment to excellence, innovation, and delivering
            high-quality software solutions to clients worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Our international development team brings together diverse technical expertise and cultural perspectives to create
              software that truly meets global business needs. We collaborate remotely across time zones, ensuring continuous
              progress on your projects and rapid response to your requirements.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With deep experience in modern development practices, we specialize in building scalable, maintainable, and
              performant applications. Our focus on strong communication, technical excellence, and commitment to high-quality
              development has earned us the trust of businesses across multiple industries.
            </p>
            
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 shadow-sm border border-yellow-100">
              <Globe className="w-8 h-8 text-amber-600 mb-4" />
              <h3 className="mb-2 text-gray-900">Global Reach</h3>
              <p className="text-sm text-gray-600">Distributed team working seamlessly across continents</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 shadow-sm border border-yellow-100">
              <Users className="w-8 h-8 text-amber-600 mb-4" />
              <h3 className="mb-2 text-gray-900">Expert Team</h3>
              <p className="text-sm text-gray-600">Skilled professionals with diverse technical backgrounds</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 shadow-sm border border-yellow-100">
              <Award className="w-8 h-8 text-amber-600 mb-4" />
              <h3 className="mb-2 text-gray-900">Quality Focus</h3>
              <p className="text-sm text-gray-600">Committed to delivering exceptional, reliable software</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 shadow-sm border border-yellow-100">
              <Clock className="w-8 h-8 text-amber-600 mb-4" />
              <h3 className="mb-2 text-gray-900">Agile Delivery</h3>
              <p className="text-sm text-gray-600">Fast, iterative development with continuous feedback</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
