import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TestRidesManagement = () => {
  const [testRides, setTestRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestRides();
  }, []);

  const fetchTestRides = async () => {
    try {
      const response = await axios.get('/admin/test-rides');
      setTestRides(response.data);
    } catch (error) {
      console.error('Error fetching test rides:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/admin/test-rides/${id}/status`, { status });
      fetchTestRides();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Test Rides Management</h1>
      
      {loading ? (
        <div className="text-center py-16">Loading test rides...</div>
      ) : (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Preferred Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {testRides.map((ride) => (
                <tr key={ride.id}>
                  <td className="px-6 py-4">
                    <div>{ride.name}</div>
                    <div className="text-xs text-gray-500">{ride.email}</div>
                  </td>
                  <td className="px-6 py-4">{ride.product?.name}</td>
                  <td className="px-6 py-4">{ride.phone}</td>
                  <td className="px-6 py-4">
                    {new Date(ride.preferred_date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">{ride.preferred_time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(ride.status)}`}>
                      {ride.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={ride.status}
                      onChange={(e) => updateStatus(ride.id, e.target.value)}
                      className="text-sm border rounded px-2 py-1"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TestRidesManagement;