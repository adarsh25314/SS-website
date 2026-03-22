import React from 'react';
import FeedbackForm from '../Feedback/FeedbackForm';
import FeedbackList from '../Feedback/FeedbackList';

const FeedbackPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Feedback & Reviews
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Share your trekking experience and read what others have to say
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FeedbackForm />
          <FeedbackList />
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;