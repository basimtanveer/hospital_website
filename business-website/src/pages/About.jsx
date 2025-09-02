import { motion } from 'framer-motion';
import { Code, Award, Users, Clock, Target, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Projects Completed', value: '150+', icon: <Target className="h-6 w-6" /> },
    { label: 'Happy Clients', value: '85+', icon: <Users className="h-6 w-6" /> },
    { label: 'Years Experience', value: '8+', icon: <Clock className="h-6 w-6" /> },
    { label: 'Technologies Mastered', value: '25+', icon: <Code className="h-6 w-6" /> },
  ];

  const values = [
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Excellence',
      description: 'Committed to delivering high-quality solutions that exceed expectations and drive real business results.'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Client-Focused',
      description: 'Your success is my priority. I work closely with clients to understand their unique needs and goals.'
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: 'Innovation',
      description: 'Staying ahead of technology trends to provide cutting-edge solutions using the latest tools and frameworks.'
    }
  ];

  const skills = [
    { name: 'React.js / Next.js', level: 95 },
    { name: 'Node.js / Express', level: 90 },
    { name: 'React Native', level: 88 },
    { name: 'UI/UX Design', level: 85 },
    { name: 'DevOps / Cloud', level: 82 },
    { name: 'AI/ML Development', level: 80 },
  ];

  return (
    <div className="py-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Hi, I'm Your
              <span className="text-primary-600 dark:text-primary-400"> Digital Partner</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              I'm a passionate full-stack developer and digital strategist with over 8 years of experience 
              helping businesses transform their ideas into powerful digital solutions. From startups to 
              enterprise companies, I've delivered innovative web applications, mobile apps, and AI-powered 
              solutions that drive growth and success.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              My expertise spans the entire development lifecycle - from initial concept and design to 
              deployment and maintenance. I believe in creating not just functional software, but 
              exceptional user experiences that make a real difference for businesses and their customers.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full font-medium">
                Full-Stack Developer
              </span>
              <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full font-medium">
                UI/UX Designer
              </span>
              <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full font-medium">
                DevOps Engineer
              </span>
              <span className="px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full font-medium">
                AI/ML Specialist
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-100 to-blue-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-xl">
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Quick Stats
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-primary-600 dark:text-primary-400 mb-2 flex justify-center">
                        {stat.icon}
                      </div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Technical Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Proficient in modern technologies and frameworks that power today's digital experiences
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Core Skills
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                My Approach
              </h3>
              <div className="space-y-6">
                <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    1. Discovery & Planning
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Understanding your business goals, target audience, and technical requirements 
                    to create a comprehensive project roadmap.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    2. Design & Development
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Creating user-centered designs and building robust, scalable solutions 
                    using modern technologies and best practices.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    3. Testing & Deployment
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Rigorous testing, optimization, and seamless deployment with ongoing 
                    support and maintenance.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Core Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide every project and client relationship
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-primary-100 dark:bg-primary-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-primary-600 dark:text-primary-400">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Professional Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              A timeline of growth, learning, and delivering exceptional results
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200 dark:bg-primary-800"></div>
            
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative flex items-center"
              >
                <div className="flex-1 pr-8 text-right">
                  <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Senior Full-Stack Developer
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      2020 - Present
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Leading complex web and mobile projects, specializing in React ecosystem 
                      and modern development practices. Expanded into AI/ML solutions.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                <div className="flex-1 pl-8"></div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative flex items-center"
              >
                <div className="flex-1 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                <div className="flex-1 pl-8">
                  <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Frontend Developer & Designer
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      2018 - 2020
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Focused on creating beautiful, responsive user interfaces and improving 
                      user experience across multiple platforms and devices.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative flex items-center"
              >
                <div className="flex-1 pr-8 text-right">
                  <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Junior Developer
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      2016 - 2018
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Started my journey in web development, learning the fundamentals and 
                      building my first commercial applications.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                <div className="flex-1 pl-8"></div>
              </motion.div>
            </div>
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
              Let's Build Something Amazing Together
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Ready to turn your ideas into powerful digital solutions?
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

export default About;