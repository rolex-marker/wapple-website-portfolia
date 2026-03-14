export function TechStack() {
  const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'Java', category: 'Backend' },
    { name: 'Go', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Redis', category: 'Database' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Azure', category: 'Cloud' },
    { name: 'GCP', category: 'Cloud' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'CI/CD', category: 'DevOps' },
    { name: 'React Native', category: 'Mobile' },
    { name: 'Flutter', category: 'Mobile' },
    { name: 'GraphQL', category: 'API' },
    { name: 'REST', category: 'API' },
    { name: 'Microservices', category: 'Architecture' },
    { name: 'Tailwind CSS', category: 'Frontend' },
  ];

  return (
    <section id="tech-stack" className="py-20 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-gray-900">Technology Stack</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We leverage modern, proven technologies to build robust and scalable solutions
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-amber-50 to-yellow-50 hover:from-amber-100 hover:to-yellow-100 px-6 py-3 rounded-xl transition-all duration-300 border border-amber-100 hover:shadow-md"
              >
                <span className="text-gray-800">{tech.name}</span>
                <span className="absolute -top-2 -right-2 bg-white text-amber-600 text-xs px-2 py-0.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-amber-200">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">
              <span className="text-gray-900">And many more...</span> We continuously explore and adopt new technologies
              to stay at the forefront of software development.
            </p>
          </div>
        </div>

        {/* Expertise Areas */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-white to-amber-50/30 rounded-xl p-6 border border-gray-100">
            <h4 className="mb-3 text-gray-900">Frontend Excellence</h4>
            <p className="text-sm text-gray-600">
              Modern frameworks, responsive design, and exceptional user experiences
            </p>
          </div>
          <div className="bg-gradient-to-br from-white to-amber-50/30 rounded-xl p-6 border border-gray-100">
            <h4 className="mb-3 text-gray-900">Backend Mastery</h4>
            <p className="text-sm text-gray-600">
              Scalable architectures, efficient APIs, and robust server-side solutions
            </p>
          </div>
          <div className="bg-gradient-to-br from-white to-amber-50/30 rounded-xl p-6 border border-gray-100">
            <h4 className="mb-3 text-gray-900">Cloud & DevOps</h4>
            <p className="text-sm text-gray-600">
              Infrastructure automation, continuous deployment, and cloud optimization
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
