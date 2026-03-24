import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, Transition } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="bg-black text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">
              <span className="text-red-600">JAN</span>VAHAN
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/products" className="hover:text-red-500 transition">Electric Bikes</Link>
            <Link to="/dealership" className="hover:text-red-500 transition">Dealership</Link>
            <Link to="/support" className="hover:text-red-500 transition">Support</Link>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex space-x-4">
            <Link to="/test-ride" className="border border-white px-4 py-2 rounded hover:bg-white hover:text-black transition">
              Test Ride
            </Link>
            <Link to="/book" className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition">
              Book Now
            </Link>
            
            {user ? (
              <div className="relative">
                <button className="flex items-center space-x-2 px-4 py-2">
                  <span>{user.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg">
                  <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-100">Dashboard</Link>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="px-4 py-2 hover:text-red-500 transition">Sign In</Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link to="/products" className="block py-2 hover:text-red-500">Electric Bikes</Link>
            <Link to="/dealership" className="block py-2 hover:text-red-500">Dealership</Link>
            <Link to="/support" className="block py-2 hover:text-red-500">Support</Link>
            <div className="flex flex-col space-y-2 mt-4">
              <Link to="/test-ride" className="border border-white px-4 py-2 text-center rounded">Test Ride</Link>
              <Link to="/book" className="bg-red-600 px-4 py-2 text-center rounded">Book Now</Link>
              {!user && <Link to="/login" className="px-4 py-2 text-center">Sign In</Link>}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;