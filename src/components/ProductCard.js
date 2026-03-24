import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      <div className="h-64 bg-gray-200">
        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4">{product.model}</p>
        <p className="text-2xl font-bold text-red-600 mb-4">{product.price}</p>
        <div className="flex justify-between items-center">
          <Link to={`/product/${product.id}`} className="text-blue-600 hover:underline">
            Explore
          </Link>
          <Link to={`/book/${product.id}`} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;