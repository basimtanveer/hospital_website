import { motion } from 'framer-motion';
import { Code, Smartphone, Palette, Server, Brain, Wrench, ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="h-12 w-12" />,
      title: 'Web Development',
      subtitle: 'Modern, Scalable Web Applications',
      description: 'I create powerful, responsive web applications using the latest technologies. From simple landing pages to complex enterprise solutions, I deliver high-performance websites that drive business growth.',
      features: [
        'React.js & Next.js development',
        'MERN stack applications',
        'Progressive Web Apps (PWA)',
        'E-commerce platforms',
        'Custom CMS solutions',
        'API integration & development'
      ],
      technologies: ['React.js', 'Next.js', 'Node.js', 'MongoDB', 'Express.js', 'TypeScript'],
      pricing: 'Starting at $2,500',
      timeline: '2-8 weeks'
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: 'App Development',
      subtitle: 'Cross-Platform Mobile Solutions',
      description: 'Native-quality mobile applications that work seamlessly across iOS and Android platforms. Built with React Native for maximum efficiency and code reusability.',
      features: [
        'React Native development',
        'Cross-platform compatibility',
        'Native performance optimization',
        'App store deployment',
        'Push notifications',
        'Offline functionality'
      ],
      technologies: ['React Native', 'Expo', 'Firebase', 'Redux', 'Native APIs', 'App Store'],
      pricing: 'Starting at $5,000',
      timeline: '4-12 weeks'
    },
    {
      icon: <Palette className="h-12 w-12" />,
      title: 'UI/UX Design',
      subtitle: 'User-Centric Design Solutions',
      description: 'Beautiful, intuitive designs that prioritize user experience and conversion optimization. I create designs that not only look great but also drive business results.',
      features: [
        'User research & personas',
        'Wireframing & prototyping',
        'Responsive design systems',
        'Accessibility compliance',
        'Conversion optimization',
        'Brand identity design'
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle', 'Framer'],
      pricing: 'Starting at $1,500',
      timeline: '1-4 weeks'
    },
    {
      icon: <Server className="h-12 w-12" />,
      title: 'DevOps Solutions',
      subtitle: 'Streamlined Development & Deployment',
      description: 'Automated CI/CD pipelines, cloud infrastructure, and deployment strategies that ensure your applications are reliable, scalable, and secure.',
      features: [
        'CI/CD pipeline setup',
        'Cloud deployment (AWS, Azure, GCP)',
        'Docker containerization',
        'Kubernetes orchestration',
        'Monitoring & logging',
        'Security implementation'
      ],
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Terraform'],
      pricing: 'Starting at $3,000',
      timeline: '2-6 weeks'
    },
    {
      icon: <Brain className="h-12 w-12" />,
      title: 'AI & Machine Learning',
      subtitle: 'Intelligent Automation Solutions',
      description: 'Custom AI models, chatbots, and data-driven applications that automate processes and provide intelligent insights for your business.',
      features: [
        'Custom ML model development',
        'Natural language processing',
        'Computer vision solutions',
        'Chatbot development',
        'Data analysis & visualization',
        'AI API integration'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'Scikit-learn', 'Pandas'],
      pricing: 'Starting at $4,000',
      timeline: '3-10 weeks'
    },
    {
      icon: <Wrench className="h-12 w-12" />,
      title: 'Custom Development',
      subtitle: 'Tailored Software Solutions',
      description: 'Unique software solutions designed specifically for your business needs. From integrations to custom tools, I build exactly what you need.',
      features: [
        'Custom software development',
        'Third-party integrations',
        'Legacy system modernization',
        'Database design & optimization',
        'Performance optimization',
        'Maintenance & support'
      ],
      technologies: ['Full-stack', 'APIs', 'Databases', 'Microservices', 'Cloud', 'Security'],
      pricing: 'Custom quote',
      timeline: 'Varies by scope'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We discuss your goals, requirements, and vision for the project.'
    },
    {
      step: '02',
      title: 'Planning',
      description: 'I create a detailed project plan with timelines and milestones.'
    },
    {
      step: '03',
      title: 'Design',
      description: 'User-centered design and prototyping for optimal user experience.'
    },
    {
      step: '04',
      title: 'Development',
      description: 'Clean, efficient code following industry best practices.'
    },
    {
      step: '05',
      title: 'Testing',
      description: 'Comprehensive testing to ensure quality and performance.'
    },
    {
      step: '06',
      title: 'Deployment',
      description: 'Smooth launch with ongoing support and maintenance.'
    }
  ];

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
            Professional
            <span className="text-primary-600 dark:text-primary-400"> Services</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to help your business thrive in the modern digital landscape
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-xl text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">
                    {service.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  What's Included:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Starting at</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{service.pricing}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Timeline</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{service.timeline}</p>
                </div>
              </div>

              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 w-full inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-200 group"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              My Development Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery every time
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-6xl font-bold text-primary-100 dark:text-primary-900/30 absolute top-4 right-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 relative z-10">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 relative z-10">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Common questions about my services and process
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: 'How long does a typical project take?',
                answer: 'Project timelines vary based on complexity and scope. Simple websites take 2-4 weeks, while complex applications can take 8-16 weeks. I provide detailed timelines during the planning phase.'
              },
              {
                question: 'Do you provide ongoing support after launch?',
                answer: 'Yes, I offer various support packages including bug fixes, updates, performance monitoring, and feature enhancements. Support terms are discussed during project planning.'
              },
              {
                question: 'Can you work with existing teams?',
                answer: 'Absolutely! I can integrate with your existing development team, provide consulting, code reviews, or lead specific aspects of your project.'
              },
              {
                question: 'What technologies do you specialize in?',
                answer: 'I specialize in modern JavaScript frameworks (React, Next.js), mobile development (React Native), cloud platforms (AWS, Azure), and AI/ML technologies (Python, TensorFlow).'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </p>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Let's discuss your project and create something amazing together
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 group"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-200"
              >
                View Portfolio
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;