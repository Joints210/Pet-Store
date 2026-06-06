import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function OrderConfirmation() {
  const { slug, orderId } = useParams();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-lg mx-auto px-4 text-center">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 mb-2">
            Thank you for your purchase! Your order has been received.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-8 inline-block">
            <p className="text-sm text-gray-500">Order ID</p>
            <p className="font-mono font-semibold text-gray-900 text-sm">{orderId}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={`/store/${slug}`} className="btn-primary">
              Continue Shopping
            </Link>
            <Link to="/create" className="btn-secondary">
              Create Your Own Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}