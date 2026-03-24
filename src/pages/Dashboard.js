import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [testRides, setTestRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const [bookingsRes, testRidesRes] = await Promise.all([
        axios.get('http://localhost:8000/api/my-bookings'),
        axios.get('http://localhost:8000/api/my-test-rides')
      ]);
      setBookings(bookingsRes.data);
      setTestRides(testRidesRes.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-4">Welcome, {user?.name}!</h1>
          <p className="text-gray-600">Manage your bookings and test rides</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bookings Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">My Bookings</h2>
            {bookings.length === 0 ? (
              <p className="text-gray-500">No bookings yet.</p>
            ) : (
              <div className="space-y-4">
                {bookings.map(booking => (
                  <div key={booking.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{booking.product.name}</p>
                        <p className="text-sm text-gray-600">Booking ID: {booking.booking_number}</p>
                        <p className="text-sm text-gray-600">Amount: ₹{booking.amount}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Test Rides Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Test Rides</h2>
            {testRides.length === 0 ? (
              <p className="text-gray-500">No test rides booked yet.</p>
            ) : (
              <div className="space-y-4">
                {testRides.map(ride => (
                  <div key={ride.id} className="border rounded-lg p-4">
                    <p className="font-semibold">{ride.product.name}</p>
                    <p className="text-sm text-gray-600">Date: {new Date(ride.preferred_date).toLocaleDateString()}</p>
                    <p className="text-sm text-gray-600">Time: {ride.preferred_time}</p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
                      ride.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      ride.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {ride.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <Link to="/products" className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">
            Browse More Bikes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;