import React, { createContext, useContext, useState, useEffect } from 'react';
import { Trek, Booking, BlogPost, Feedback } from '../types';

interface DataContextType {
  treks: Trek[];
  bookings: Booking[];
  blogs: BlogPost[];
  feedback: Feedback[];
  addTrek: (trek: Omit<Trek, 'id' | 'createdAt'>) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'bookingDate'>) => void;
  addFeedback: (feedback: Omit<Feedback, 'id' | 'date'>) => void;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

import RajgadImage from '../assets/Rajgad.JPG';
import HarishchandragadImage from '../assets/Harishchandragad.JPG';
import RaigadImage from '../assets/IMG_0472.JPG';

const initialTreks: Trek[] = [
  {
    id: '1',
    title: 'Rajgad Fort Trek',
    description: 'Experience the majestic Rajgad Fort, the crown jewel of Maratha empire. A moderate trek offering stunning views of the Sahyadri mountains.',
    difficulty: 'Moderate',
    duration: '1 Day',
    price: 800,
    image: RajgadImage,
    location: 'Pune, Maharashtra',
    maxParticipants: 25,
    availableSlots: 20,
    features: ['Transportation', 'Breakfast', 'Guide', 'First Aid'],
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Raigad Fort Trek',
    description: 'Ascend the historic Raigad Fort, once the capital of Chhatrapati Shivaji Maharaj. Enjoy panoramic views and explore ancient architecture.',
    difficulty: 'Moderate',
    duration: '1 Day',
    price: 900,
    image: RaigadImage,
    location: 'Raigad, Maharashtra',
    maxParticipants: 30,
    availableSlots: 25,
    features: ['Transportation', 'Lunch', 'Guide', 'Entry Fees'],
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Harishchandragad Night Trek',
    description: 'Challenge yourself with this night trek to Harishchandragad. Experience the famous Konkan Kada and stunning sunrise views.',
    difficulty: 'Moderate',
    duration: '2 Days',
    price: 1500,
    image: HarishchandragadImage,
    location: 'Ahmednagar, Maharashtra',
    maxParticipants: 15,
    availableSlots: 10,
    features: ['Transportation', 'Meals', 'Camping', 'Expert Guide'],
    createdAt: new Date().toISOString()
  }
];

const initialBlogs: BlogPost[] = [
  {
    id: '1',
    title: 'Essential Trekking Gear for Monsoon Season',
    content: 'Monsoon trekking in the Western Ghats requires specific preparation...',
    excerpt: 'Complete guide to monsoon trekking essentials including waterproof gear, proper footwear, and safety equipment.',
    image: 'https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Priya Sharma',
    publishDate: '2024-01-15',
    tags: ['gear', 'monsoon', 'safety']
  },
  {
    id: '2',
    title: 'Top 10 Forts to Trek Around Pune',
    content: 'Pune is surrounded by magnificent forts that offer excellent trekking opportunities...',
    excerpt: 'Discover the best fort treks around Pune, from beginner-friendly to challenging adventures.',
    image: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Amit Patil',
    publishDate: '2024-01-10',
    tags: ['forts', 'pune', 'trekking']
  }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [treks, setTreks] = useState<Trek[]>(initialTreks);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blogs] = useState<BlogPost[]>(initialBlogs);
  const [feedback, setFeedback] = useState<Feedback[]>([]);

  useEffect(() => {
    const storedTreks = localStorage.getItem('treks');
    const storedBookings = localStorage.getItem('bookings');
    const storedFeedback = localStorage.getItem('feedback');
    
    if (storedTreks) setTreks(JSON.parse(storedTreks));
    if (storedBookings) setBookings(JSON.parse(storedBookings));
    if (storedFeedback) setFeedback(JSON.parse(storedFeedback));
  }, []);

  const addTrek = (trekData: Omit<Trek, 'id' | 'createdAt'>) => {
    const newTrek: Trek = {
      ...trekData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedTreks = [...treks, newTrek];
    setTreks(updatedTreks);
    localStorage.setItem('treks', JSON.stringify(updatedTreks));
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'status' | 'bookingDate'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: Date.now().toString(),
      status: 'pending',
      bookingDate: new Date().toISOString()
    };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
  };

  const addFeedback = (feedbackData: Omit<Feedback, 'id' | 'date'>) => {
    const newFeedback: Feedback = {
      ...feedbackData,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };
    const updatedFeedback = [...feedback, newFeedback];
    setFeedback(updatedFeedback);
    localStorage.setItem('feedback', JSON.stringify(updatedFeedback));
  };

  const updateBookingStatus = (bookingId: string, status: Booking['status']) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId ? { ...booking, status } : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
  };

  return (
    <DataContext.Provider value={{
      treks,
      bookings,
      blogs,
      feedback,
      addTrek,
      addBooking,
      addFeedback,
      updateBookingStatus
    }}>
      {children}
    </DataContext.Provider>
  );
};