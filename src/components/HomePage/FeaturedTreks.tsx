import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useData } from '../../contexts/DataContext';

const FeaturedTreks: React.FC = () => {
  const { treks } = useData();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section className="py-20 bg-trek-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-trek-dark mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Featured Treks
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Discover our most popular trekking destinations in India
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treks.slice(0, 3).map((trek, index) => (
            <motion.div
              key={trek.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={trek.image}
                  alt={trek.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getDifficultyColor(trek.difficulty)}`}>
                    {trek.difficulty}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-trek-dark group-hover:text-trek-green transition-colors">{trek.title}</h3>
                  <span className="text-xl font-bold text-trek-green">₹{trek.price}</span>
                </div>

                <p className="text-gray-600 mb-6 line-clamp-2 text-sm">{trek.description}</p>

                <div className="space-y-3 mb-6 border-t border-gray-100 pt-4">
                  <div className="flex items-center text-gray-500 text-sm">
                    <MapPin className="h-4 w-4 mr-3 text-trek-gold" />
                    <span>{trek.location}</span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="h-4 w-4 mr-3 text-trek-gold" />
                    <span>{trek.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Users className="h-4 w-4 mr-3 text-trek-gold" />
                    <span>{trek.availableSlots} slots available</span>
                  </div>
                </div>

                <Link
                  to={`/treks/${trek.id}`}
                  className="w-full block text-center bg-gray-50 hover:bg-trek-green text-gray-900 hover:text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center group/btn"
                >
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            to="/treks"
            className="inline-flex items-center px-8 py-3 border-2 border-trek-dark text-trek-dark hover:bg-trek-dark hover:text-white rounded-full text-lg font-semibold transition-all duration-300"
          >
            View All Treks
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTreks;