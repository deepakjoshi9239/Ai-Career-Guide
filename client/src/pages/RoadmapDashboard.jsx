import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../components/AuthProvider";
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function RoadmapDashboard() {
  const { token, user } = useContext(AuthContext);
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
  api.get('/api/roadmap')
      .then(res => setRoadmaps(res.data.items || []))
      .catch(() => setError("Failed to load roadmaps"))
      .finally(() => setLoading(false));
  }, [token]);

  // Dashboard summary stats
  const total = roadmaps.length;
  const completed = roadmaps.filter(rm => (rm.progress?.percent || 0) === 100).length;
  const inProgress = total - completed;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-16 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-pink-400 to-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-500"></div>
      </div>
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animation: 'float 10s infinite ease-in-out'
            }}
          />
        ))}
      </div>
      <div className="max-w-5xl mx-auto px-4 pt-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent animate-fade-in-up">
          Welcome{user ? `, ${user.name}` : ''}!
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 text-center animate-fade-in-up">
          This is your personalized AI Career Dashboard. Track your learning progress, manage your roadmaps, and stay motivated!
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 animate-fade-in-up">
          <div className="backdrop-blur-xl bg-white/10 border-2 border-purple-400 rounded-2xl shadow-2xl p-6 flex flex-col items-center">
            <span className="text-3xl mb-2">📚</span>
            <div className="text-2xl font-bold text-purple-300">{total}</div>
            <div className="text-gray-200">Total Roadmaps</div>
          </div>
          <div className="backdrop-blur-xl bg-white/10 border-2 border-blue-400 rounded-2xl shadow-2xl p-6 flex flex-col items-center">
            <span className="text-3xl mb-2">🚀</span>
            <div className="text-2xl font-bold text-blue-300">{inProgress}</div>
            <div className="text-gray-200">In Progress</div>
          </div>
          <div className="backdrop-blur-xl bg-white/10 border-2 border-green-400 rounded-2xl shadow-2xl p-6 flex flex-col items-center">
            <span className="text-3xl mb-2">✅</span>
            <div className="text-2xl font-bold text-green-300">{completed}</div>
            <div className="text-gray-200">Completed</div>
          </div>
        </div>

        {/* Roadmaps List */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-purple-200 animate-fade-in-up">Your Roadmaps</h2>
          {loading && <div className="text-center text-blue-400">Loading...</div>}
          {error && <div className="text-center text-red-400">{error}</div>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmaps.map((rm) => (
              <div key={rm._id} className="backdrop-blur-xl bg-white/10 border-2 border-purple-200 rounded-2xl shadow-2xl p-6 animate-fade-in-up hover:scale-105 transition-transform duration-300">
                <h3 className="text-xl font-bold text-purple-200 mb-2">{rm.goal}</h3>
                <div className="mb-2 text-gray-200">Timeline: <span className="font-semibold">{rm.timeline}</span></div>
                <div className="mb-2 text-gray-200">Progress: <span className="font-semibold">{rm.progress?.percent || 0}%</span></div>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                  <div className="bg-gradient-to-r from-purple-400 to-blue-400 h-2 rounded-full" style={{ width: `${rm.progress?.percent || 0}%` }}></div>
                </div>
                <div className="text-xs text-gray-400">Last updated: {new Date(rm.updatedAt).toLocaleString()}</div>
                <button
                  className="mt-4 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg shadow hover:from-blue-500 hover:to-purple-500 transition-all duration-200"
                  onClick={() => navigate(`/roadmap/${rm._id}`)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
          {roadmaps.length === 0 && !loading && (
            <div className="text-center text-gray-400 mt-8">No roadmaps found. Generate your first roadmap!</div>
          )}
        </div>

        {/* Call to Action */}
        <div className="flex flex-col items-center gap-4 animate-fade-in-up">
          <span className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold text-lg shadow">
            Ready to level up? <Link to="/learning-path" className="underline text-purple-200 hover:text-blue-200">Generate a new roadmap</Link>
          </span>
          <button
            onClick={() => navigate('/interview-prep')}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold text-lg shadow hover:from-blue-500 hover:to-green-500 transition-all duration-200"
          >
            🚀 Get Interview Preparation
          </button>
        </div>
      </div>
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}
