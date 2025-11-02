import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Users, TrendingUp, Shield, Zap, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import AnimatedCounter from '../components/AnimatedCounter';
import TechStack from '../components/TechStack';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import Newsletter from '../components/Newsletter';
import ParallaxSection from '../components/ParallaxSection';

export default function HomePage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const services = [
    {
      title: 'Hotel Services Design',
      description: 'Concept design and IT infrastructure tailored for hospitality',
      image: 'https://images.unsplash.com/photo-1632141021009-a6b6021cde21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGludGVyaW9yJTIwbW9kZXJufGVufDF8fHx8MTc2MjA0ODI3MXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Hospitality Technology',
      description: 'Wi-Fi, networking, VOIP, and access control solutions',
      image: 'https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXRhJTIwY2VudGVyJTIwbmV0d29ya3xlbnwxfHx8fDE3NjIwNDgyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Value & Delivery Excellence',
      description: 'End-to-end strategy, deployment, and maintenance',
      image: 'https://images.unsplash.com/photo-1595134334453-46c042d486f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NjIwNDgyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const benefits = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Support',
      description: 'Round-the-clock technical assistance whenever you need it'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Expert Team',
      description: 'Certified professionals with deep industry expertise'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Proven Results',
      description: '50+ successful projects across diverse sectors'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Enterprise Security',
      description: 'Multi-layered protection for your infrastructure'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Fast Deployment',
      description: 'Efficient implementation with minimal disruption'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Quality Assurance',
      description: 'Rigorous testing and validation processes'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen bg-white pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 bg-[#FAAF1E]/10 text-[#FAAF1E] rounded-full text-sm mb-6"
              >
                Hospitality & IT Technology Solutions
              </motion.div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl text-[#111230] mb-8 leading-[0.95]">
                Seamless<br />
                technology<br />
                <span className="text-[#FAAF1E]">starts here</span>
              </h1>
              <p className="text-xl text-[#59595B] mb-10 max-w-md">
                Scalable IT solutions that simplify operations and elevate guest experience for modern hospitality businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/services"
                  className="px-8 py-4 bg-[#111230] text-white rounded-md hover:bg-[#FAAF1E] hover:text-[#111230] transition-all duration-300 inline-flex items-center justify-center group"
                >
                  Explore Solutions
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 border-2 border-[#111230] text-[#111230] rounded-md hover:bg-[#111230] hover:text-white transition-all duration-300 inline-flex items-center justify-center"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>

            {/* Right: Image Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-square rounded-2xl overflow-hidden"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1758714919732-a72606197238?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjIwNDgyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Hotel Technology"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-[4/5] rounded-2xl overflow-hidden"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1632141021009-a6b6021cde21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGludGVyaW9yJTIwbW9kZXJufGVufDF8fHx8MTc2MjA0ODI3MXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Modern Hotel"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 pt-12">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-[4/5] rounded-2xl overflow-hidden"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1595134334453-46c042d486f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NjIwNDgyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Technology Infrastructure"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-square rounded-2xl overflow-hidden"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXRhJTIwY2VudGVyJTIwbmV0d29ya3xlbnwxfHx8fDE3NjIwNDgyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Network Solutions"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 border-t border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex items-center justify-between flex-wrap gap-8"
          >
            <motion.p variants={fadeInUp} className="text-sm text-[#59595B]">
              Trusted by leading organizations
            </motion.p>
            <div className="flex items-center gap-12 flex-wrap">
              {['Mövenpick', 'PKLI', 'Bacha Khan Airport', 'Centaurus'].map((client, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, color: '#FAAF1E' }}
                  className="text-lg text-[#111230] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  {client}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { end: 50, suffix: '+', label: 'Projects Delivered' },
              { end: 15, suffix: '+', label: 'Years Experience' },
              { end: 99.9, suffix: '%', label: 'System Uptime', decimals: 1 },
              { end: 2, suffix: 'M+', label: 'Users Served' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#FAAF1E] transition-colors"
              >
                <div className="text-5xl md:text-6xl text-[#FAAF1E] mb-2">
                  <AnimatedCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </div>
                <div className="text-[#59595B]">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-[#111230] mb-6">
              Our services
            </h2>
            <p className="text-xl text-[#59595B] max-w-2xl">
              Comprehensive technology solutions designed for hospitality excellence
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <Link to="/services" className="block">
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 bg-gray-100">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <h3 className="text-2xl text-[#111230] mb-3 group-hover:text-[#FAAF1E] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#59595B] mb-4">{service.description}</p>
                  <div className="flex items-center text-[#111230] group-hover:text-[#FAAF1E] transition-colors">
                    <span className="text-sm mr-2">Learn more</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - Benefits Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl md:text-5xl text-[#111230] mb-6">
              Why choose Constier?
            </h2>
            <p className="text-xl text-[#59595B] max-w-2xl mx-auto">
              Industry-leading expertise combined with unwavering commitment to your success
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#FAAF1E] transition-all"
              >
                <div className="w-16 h-16 bg-[#FAAF1E]/10 rounded-xl flex items-center justify-center text-[#FAAF1E] mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl text-[#111230] mb-3">{benefit.title}</h3>
                <p className="text-[#59595B]">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Project with Parallax */}
      <section className="py-24 bg-[#111230] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm mb-6">
                Featured Project
              </div>
              <h2 className="text-5xl md:text-6xl mb-6 leading-tight">
                Bacha Khan<br />
                International<br />
                Airport
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Complete IT infrastructure and network deployment serving 2M+ annual passengers with 24/7 connectivity.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="text-3xl text-[#FAAF1E] mb-1">
                    <AnimatedCounter end={2} suffix="M+" />
                  </div>
                  <div className="text-sm text-gray-400">Annual Passengers</div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="text-3xl text-[#FAAF1E] mb-1">
                    <AnimatedCounter end={99.9} suffix="%" decimals={1} />
                  </div>
                  <div className="text-sm text-gray-400">Uptime Achieved</div>
                </div>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center text-[#FAAF1E] hover:text-white transition-colors group"
              >
                <span className="mr-2">View case study</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <ParallaxSection offset={30}>
              <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="aspect-[4/3] rounded-2xl overflow-hidden"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1635073630004-97c3587ebcbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwb3J0JTIwdGVybWluYWwlMjBtb2Rlcm58ZW58MXx8fHwxNzYyMDExMTgwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Airport Project"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </ParallaxSection>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl md:text-5xl text-[#111230] mb-6">
              Technologies we work with
            </h2>
            <p className="text-xl text-[#59595B] max-w-2xl mx-auto">
              Enterprise-grade solutions from industry-leading vendors
            </p>
          </motion.div>

          <TechStack />
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-[#111230] mb-6">
              Trusted by<br />
              industry leaders
            </h2>
          </motion.div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#111230] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight">
              Let's build something<br />
              <span className="text-[#FAAF1E]">remarkable</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Transform your hospitality technology infrastructure with industry-leading solutions
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-10 py-5 bg-[#FAAF1E] text-[#111230] rounded-md hover:bg-white transition-all duration-300 group"
            >
              Start Your Project
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
