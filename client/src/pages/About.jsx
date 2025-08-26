import React from 'react';

const About = () => (
  <div className="relative min-h-[80vh] flex flex-col items-center justify-center py-16 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden animate-fade-in-up">
    {/* Animated background blobs */}
    <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 opacity-30 rounded-full blur-3xl animate-pulse z-0" />
    <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-20 rounded-full blur-2xl animate-pulse z-0" />
    <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-gradient-to-r from-pink-400 to-red-400 opacity-20 rounded-full blur-3xl animate-pulse z-0" />
    {/* Floating particles */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(16)].map((_, i) => (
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
    <span className="text-6xl mb-4 animate-bounce z-10">🤖</span>
    <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2 drop-shadow-lg z-10">About AI Career Guide</h1>
    <p className="text-lg text-gray-200 max-w-2xl text-center mb-6 z-10">
      <b>AI Career Guide</b> is your personalized platform to launch and accelerate your career in Artificial Intelligence. Our mission is to empower learners and professionals with curated learning paths, real-world projects, and expert guidance—so you can stand out in interviews and thrive in the AI industry.
    </p>
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 max-w-2xl w-full animate-fade-in-up z-10">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-2">Our Mission</h2>
      <p className="text-gray-200 mb-4">
        We believe everyone deserves a clear, motivating path to a successful AI career. Whether you're a student, a career switcher, or an experienced developer, our platform adapts to your goals and helps you build a portfolio that truly impresses.
      </p>
      <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-2">What Makes Us Unique?</h2>
      <ul className="list-disc list-inside text-gray-200 space-y-2 mb-6">
        <li>🚀 Personalized, step-by-step learning journeys</li>
        <li>💡 Real-world, portfolio-ready projects</li>
        <li>🤝 Community and mentorship support</li>
        <li>📈 Progress tracking and interview prep</li>
        <li>🌐 Global AI community and networking</li>
        <li>🎓 Expert-led webinars, workshops, and AMAs</li>
      </ul>
      <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-2">Meet the Team</h2>
      <p className="text-gray-200 mb-4">Our team is made up of passionate AI engineers, educators, and career coaches dedicated to your success. We collaborate with industry leaders to keep our content cutting-edge and relevant.</p>
      <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent mb-2">Get Involved</h2>
      <p className="text-gray-200 mb-2">Join our community, attend live events, contribute to open-source projects, or become a mentor. We’re here to help you every step of the way!</p>
      <div className="flex flex-col md:flex-row gap-4 mt-6">
        <a href="/community" className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold text-lg shadow-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-200 text-center">Join the Community</a>
  <a href="/learning-path" className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-lg shadow-lg hover:from-purple-500 hover:to-pink-500 transition-all duration-200 text-center">Explore Careers</a>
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

export default About;
