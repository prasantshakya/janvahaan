import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    bookings: 0,
    testRides: 0,
    users: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [products, bookings, testRides, users] = await Promise.all([
        axios.get('/admin/products'),
        axios.get('/admin/bookings'),
        axios.get('/admin/test-rides'),
        axios.get('/admin/users')
      ]);
      
      setStats({
        products: products.data.length,
        bookings: bookings.data.length,
        testRides: testRides.data.length,
        users: users.data.length
      });
      
      setRecentBookings(bookings.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { title: 'Total Products', value: stats.products, icon: '🛵', color: 'bg-blue-500', link: '/admin/products' },
    { title: 'Total Bookings', value: stats.bookings, icon: '📅', color: 'bg-green-500', link: '/admin/bookings' },
    { title: 'Test Rides', value: stats.testRides, icon: '🚗', color: 'bg-yellow-500', link: '/admin/test-rides' },
    { title: 'Total Users', value: stats.users, icon: '👥', color: 'bg-purple-500', link: '/admin/users' },
  ];

  if (loading) {
    return <div className="text-center py-16">Loading dashboard...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <Link to={stat.link} key={index}>
            <div className={`${stat.color} text-white rounded-lg shadow-lg p-6 hover:opacity-90 transition`}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm opacity-90">{stat.title}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className="text-4xl">{stat.icon}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      {/* Recent Bookings */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Recent Bookings</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Booking ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="px-6 py-4 text-sm">{booking.booking_number}</td>
                  <td className="px-6 py-4 text-sm">{booking.customer_details?.name || 'N/A'}</td>
                  <td className="px-6 py-4 text-sm">{booking.product?.name}</td>
                  <td className="px-6 py-4 text-sm">₹{booking.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;