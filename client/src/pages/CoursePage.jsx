import React from 'react';
import { useNavigate } from 'react-router-dom';

const courses = [
  {
    id: 'ml-foundations',
    title: 'Machine Learning Foundations',
    description: 'Learn the basics of machine learning, including supervised and unsupervised learning, model evaluation, and core algorithms.',
    icon: '📊',
    color: 'purple',
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning & Neural Networks',
    description: 'Dive into neural networks, backpropagation, CNNs, RNNs, and modern deep learning frameworks.',
    icon: '🧠',
    color: 'blue',
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing',
    description: 'Master text processing, embeddings, transformers, and build real-world NLP applications.',
    icon: '💬',
    color: 'green',
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    description: 'Explore image processing, object detection, and state-of-the-art vision models.',
    icon: '🖼️',
    color: 'yellow',
  },
  {
    id: 'ai-ethics',
    title: 'AI Ethics & Responsible AI',
    description: 'Understand fairness, bias, explainability, and the societal impact of AI systems.',
    icon: '⚖️',
    color: 'red',
  },
  {
    id: 'ai-career',
    title: 'AI Career & Portfolio',
    description: 'Build your AI portfolio, prepare for interviews, and learn how to land your dream job.',
    icon: '🚀',
    color: 'pink',
  },
];

const CoursePage = () => {
  const navigate = useNavigate();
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
      <section className="max-w-6xl mx-auto px-4 pt-16">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">AI Courses</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <div
              key={course.id}
              className="backdrop-blur-xl bg-white/10 border-2 border-purple-200 rounded-2xl shadow-2xl p-8 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300 animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">{course.icon}</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">{course.title}</h2>
              <p className="text-gray-200 mb-4">{course.description}</p>
              <button className="mt-auto px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-md hover:from-purple-600 hover:to-blue-600 transition-colors duration-200 text-lg" onClick={() => navigate(`/courses/${course.id}`)}>
                Start Course
              </button>
            </div>
          ))}
        </div>
      </section>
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
};

export default CoursePage;
