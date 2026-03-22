import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import HomePage from './components/Pages/HomePage';
import TrekList from './components/TrekList/TrekList';
import TrekDetails from './components/TrekDetails/TrekDetails';
import BookingForm from './components/Booking/BookingForm';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import UserProfile from './components/Profile/UserProfile';
import AdminDashboard from './components/Admin/AdminDashboard';
import BlogList from './components/Blogs/BlogList';
import BlogDetail from './components/Blogs/BlogDetail';
import FeedbackPage from './components/Pages/FeedbackPage';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div>
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/treks" element={<TrekList />} />
                <Route path="/treks/:id" element={<TrekDetails />} />
                <Route path="/booking" element={<BookingForm />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/blogs" element={<BlogList />} />
                <Route path="/blogs/:id" element={<BlogDetail />} />
                <Route path="/feedback" element={<FeedbackPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;