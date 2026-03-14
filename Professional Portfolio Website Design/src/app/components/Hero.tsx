import { ArrowRight, Code2, Sparkles } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100 pt-24 pb-20 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm text-gray-700">International Software Development Team</span>
          </div>

          {/* Main Heading */}
          <h1 className="mb-6 text-gray-900">
            <span className="block text-5xl md:text-6xl lg:text-7xl">Building Scalable Software</span>
            <span className="block text-5xl md:text-6xl lg:text-7xl mt-2">for Global Businesses</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            We are a highly skilled team of experienced developers collaborating internationally to build modern digital products.
            From AI systems, web applications and mobile apps to backend systems, automation tools, and custom software solutions—we deliver
            scalable technology that drives your business forward.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="group w-full sm:w-auto bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <span>View Our Work</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto bg-white text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 border border-gray-200"
            >
              <Code2 className="w-5 h-5" />
              <span>Contact Our Team</span>
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm">
              <div className="text-3xl md:text-4xl text-gray-900 mb-1">50+</div>
              <div className="text-sm text-gray-600">Projects Delivered</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm">
              <div className="text-3xl md:text-4xl text-gray-900 mb-1">15+</div>
              <div className="text-sm text-gray-600">Countries Served</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm">
              <div className="text-3xl md:text-4xl text-gray-900 mb-1">98%</div>
              <div className="text-sm text-gray-600">Client Satisfaction</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm">
              <div className="text-3xl md:text-4xl text-gray-900 mb-1">24/7</div>
              <div className="text-sm text-gray-600">Global Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
