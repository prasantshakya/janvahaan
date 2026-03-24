import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`https://janvaahan.com/backend/public/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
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

  if (!product) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl">Product not found</h2>
      </div>
    );
  }

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <img src={product.image_url} alt={product.name} className="w-full rounded-lg shadow-lg" />
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-2xl text-red-600 font-bold mb-4">{product.price}</p>
            <p className="text-gray-600 mb-6">{product.description}</p>
            
            <div className="border-t border-b py-4 mb-6">
              <h3 className="font-semibold mb-2">Key Specifications</h3>
              <ul className="space-y-2">
                <li>⚡ Range: {product.range} km</li>
                <li>🚀 Top Speed: {product.top_speed} km/h</li>
                <li>🔋 Battery: Lithium-ion</li>
                <li>⚡ Charging Time: 2-3 hours</li>
              </ul>
            </div>
            
            <div className="flex space-x-4">
              <Link to={`/test-ride/${product.id}`} className="border-2 border-black px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">
                Book Test Ride
              </Link>
              <Link to={`/book/${product.id}`} className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;