import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, MapPin, Users, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';

const TrekDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { treks } = useData();
  const { user } = useAuth();
  const [participants, setParticipants] = useState(1);
  const [showBooking, setShowBooking] = useState(false);

  const trek = treks.find(t => t.id === id);

  if (!trek) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Trek Not Found</h1>
          <button
            onClick={() => navigate('/treks')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors duration-200"
          >
            Back to Treks
          </button>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setShowBooking(true);
  };

  const totalPrice = trek.price * participants;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-95">
          <div className="relative">
            <img
              src={trek.image}
              alt={trek.title}
              className="w-full h-96 object-cover"
            />
            <div className="absolute top-6 left-6">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getDifficultyColor(trek.difficulty)}`}>
                {trek.difficulty}
              </span>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {trek.title}
                </h1>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-5 w-5 mr-2" />
                    <span>{trek.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>{trek.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-5 w-5 mr-2" />
                    <span>{trek.availableSlots} slots available</span>
                  </div>
                </div>

                <div className="prose max-w-none mb-8">
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {trek.description}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {trek.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-8">
                  <div className="flex items-center mb-2">
                    <AlertCircle className="h-5 w-5 text-orange-500 mr-2" />
                    <h4 className="font-semibold text-orange-800">Important Notes</h4>
                  </div>
                  <ul className="text-orange-700 space-y-1">
                    <li>• Please carry valid ID proof for verification</li>
                    <li>• Minimum age requirement: 16 years</li>
                    <li>• Booking confirmation subject to availability</li>
                    <li>• Cancellation policy applies as per terms</li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
                  <div className="text-center mb-6">
                    <span className="text-3xl font-bold text-orange-600">₹{trek.price}</span>
                    <span className="text-gray-600 ml-2">per person</span>
                  </div>

                  {!showBooking ? (
                    <button
                      onClick={handleBooking}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold transition-colors duration-200 mb-4"
                    >
                      Book Now
                    </button>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Number of Participants
                        </label>
                        <select
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={participants}
                          onChange={(e) => setParticipants(parseInt(e.target.value))}
                        >
                          {[...Array(Math.min(10, trek.availableSlots))].map((_, i) => (
                            <option key={i + 1} value={i + 1}>{i + 1}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div className="border-t pt-4">
                        <div className="flex justify-between mb-2">
                          <span>Price per person:</span>
                          <span>₹{trek.price}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                          <span>Participants:</span>
                          <span>{participants}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-lg">
                          <span>Total:</span>
                          <span>₹{totalPrice}</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => navigate('/booking', { state: { trek, participants, totalPrice } })}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold transition-colors duration-200"
                      >
                        Proceed to Booking
                      </button>
                    </div>
                  )}

                  <div className="mt-6 space-y-3 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>Free cancellation up to 24 hours</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      <span>Instant confirmation</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      <span>Group discounts available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrekDetails;