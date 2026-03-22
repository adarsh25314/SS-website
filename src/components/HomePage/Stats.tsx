import React from 'react';
import { Users, Mountain, Award, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  {
    icon: Users,
    value: '5000+',
    label: 'Happy Trekkers',
    color: 'text-trek-gold'
  },
  {
    icon: Mountain,
    value: '150+',
    label: 'Treks Completed',
    color: 'text-trek-gold'
  },
  {
    icon: Award,
    value: '50+',
    label: 'Destinations',
    color: 'text-trek-gold'
  },
  {
    icon: Calendar,
    value: '8+',
    label: 'Years Experience',
    color: 'text-trek-gold'
  }
];

const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-trek-dark relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-trek-gold to-transparent opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors border border-white/10">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-white">{stat.value}</div>
              <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;