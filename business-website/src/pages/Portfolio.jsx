import { motion } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, Github, Code, Smartphone, Palette, Server, Brain, Wrench } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include product management, user authentication, and real-time inventory.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe API', 'JWT'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['40% increase in conversion rate', '60% faster page load times', '500+ daily active users'],
      icon: <Code className="h-6 w-6" />
    },
    {
      id: 2,
      title: 'Fitness Tracking App',
      category: 'mobile',
      description: 'Cross-platform mobile app built with React Native. Features workout tracking, progress analytics, and social sharing capabilities.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      technologies: ['React Native', 'Firebase', 'Redux', 'Charts.js', 'Push Notifications'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['10K+ downloads in first month', '4.8/5 app store rating', '85% user retention'],
      icon: <Smartphone className="h-6 w-6" />
    },
    {
      id: 3,
      title: 'SaaS Dashboard Redesign',
      category: 'design',
      description: 'Complete UI/UX redesign of a complex SaaS dashboard. Improved user experience and increased user engagement through intuitive design.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      technologies: ['Figma', 'React.js', 'Tailwind CSS', 'Framer Motion', 'User Research'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['50% reduction in support tickets', '35% increase in user engagement', '25% faster task completion'],
      icon: <Palette className="h-6 w-6" />
    },
    {
      id: 4,
      title: 'AI Chatbot Platform',
      category: 'ai',
      description: 'Intelligent chatbot platform with natural language processing. Built custom ML models for intent recognition and response generation.',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop',
      technologies: ['Python', 'TensorFlow', 'OpenAI API', 'React.js', 'WebSocket'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['90% accuracy in intent recognition', '70% reduction in support costs', '24/7 automated support'],
      icon: <Brain className="h-6 w-6" />
    },
    {
      id: 5,
      title: 'DevOps Pipeline Setup',
      category: 'devops',
      description: 'Complete CI/CD pipeline implementation for a fintech startup. Automated testing, deployment, and monitoring across multiple environments.',
      image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=600&h=400&fit=crop',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Monitoring'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['80% faster deployment times', '99.9% uptime achieved', '50% reduction in infrastructure costs'],
      icon: <Server className="h-6 w-6" />
    },
    {
      id: 6,
      title: 'Custom CRM System',
      category: 'custom',
      description: 'Tailored customer relationship management system with advanced reporting, automation workflows, and third-party integrations.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      technologies: ['Next.js', 'PostgreSQL', 'Prisma', 'Stripe', 'Email APIs', 'Charts'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['30% increase in sales efficiency', '100% accurate reporting', '15+ integrations'],
      icon: <Wrench className="h-6 w-6" />
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', icon: <Code className="h-4 w-4" /> },
    { id: 'web', label: 'Web Apps', icon: <Code className="h-4 w-4" /> },
    { id: 'mobile', label: 'Mobile Apps', icon: <Smartphone className="h-4 w-4" /> },
    { id: 'design', label: 'UI/UX Design', icon: <Palette className="h-4 w-4" /> },
    { id: 'devops', label: 'DevOps', icon: <Server className="h-4 w-4" /> },
    { id: 'ai', label: 'AI/ML', icon: <Brain className="h-4 w-4" /> },
    { id: 'custom', label: 'Custom Dev', icon: <Wrench className="h-4 w-4" /> }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="py-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured
            <span className="text-primary-600 dark:text-primary-400"> Portfolio</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12">
            Explore a selection of successful projects that showcase my expertise across web development, 
            mobile apps, design, DevOps, and AI/ML solutions
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  filter === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                }`}
              >
                {category.icon}
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              layout
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4 bg-white dark:bg-gray-900 p-2 rounded-lg shadow-lg">
                  <div className="text-primary-600 dark:text-primary-400">
                    {project.icon}
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    className="bg-white dark:bg-gray-900 p-2 rounded-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                  >
                    <ExternalLink className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="bg-white dark:bg-gray-900 p-2 rounded-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                  >
                    <Github className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Key Results:
                  </h4>
                  <ul className="space-y-2">
                    {project.results.map((result, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span className="text-gray-600 dark:text-gray-300 text-sm">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <a
                    href={project.liveUrl}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    View Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800 mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Case Study
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Deep dive into a complex project and its impact
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  TechCorp Enterprise Platform
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  A comprehensive enterprise solution that streamlined internal processes 
                  and improved team collaboration for a 500+ employee technology company.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Challenge:</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Legacy systems causing inefficiencies and poor user experience across departments.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Solution:</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Modern React-based platform with microservices architecture and real-time collaboration features.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Impact:</h4>
                    <ul className="text-gray-600 dark:text-gray-300 text-sm space-y-1">
                      <li>• 60% improvement in workflow efficiency</li>
                      <li>• $200K annual cost savings</li>
                      <li>• 95% user adoption rate within 3 months</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary-100 to-blue-100 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=300&fit=crop"
                  alt="TechCorp Platform"
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
                <div className="mt-4 flex justify-center space-x-4">
                  <a
                    href="#"
                    className="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Case Study
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Technologies I Work With
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Modern tools and frameworks for cutting-edge solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { name: 'React.js', logo: '⚛️' },
              { name: 'Next.js', logo: '▲' },
              { name: 'Node.js', logo: '🟢' },
              { name: 'Python', logo: '🐍' },
              { name: 'TypeScript', logo: '📘' },
              { name: 'MongoDB', logo: '🍃' },
              { name: 'AWS', logo: '☁️' },
              { name: 'Docker', logo: '🐳' },
              { name: 'Figma', logo: '🎨' },
              { name: 'TensorFlow', logo: '🧠' },
              { name: 'React Native', logo: '📱' },
              { name: 'Kubernetes', logo: '⚙️' }
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="text-center group cursor-pointer"
              >
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-2">
                  <div className="text-4xl mb-3">{tech.logo}</div>
                  <h3 className="font-medium text-gray-900 dark:text-white text-sm">
                    {tech.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 dark:bg-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Want to See Your Project Here?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Let's create something extraordinary that showcases your brand and drives results
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;