import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-[70vh] py-12 bg-gradient-to-br from-slate-50 to-purple-100 animate-fade-in-up">
    <span className="text-7xl mb-4 animate-bounce">😕</span>
    <h1 className="text-4xl font-extrabold text-purple-700 mb-2">404 - Page Not Found</h1>
    <p className="text-lg text-gray-600 mb-6">The page you are looking for does not exist or has been moved.</p>
    <Link
      to="/"
      className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold text-lg px-8 py-3 rounded-full shadow-lg hover:from-blue-500 hover:to-green-400 transition-all duration-200"
    >
      Go Home
    </Link>
  </div>
);

export default NotFound;
