import React, { useContext, useState } from 'react';
import { AuthContext } from '../components/AuthProvider';
import api from '../api';

const testimonials = [
  {
    name: 'Ava Smith',
    role: 'AI Engineer',
    quote: 'This community helped me land my dream job in AI! The support and resources are unmatched.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Liam Chen',
    role: 'ML Researcher',
    quote: 'I found mentors, collaborators, and friends. The events and discussions are world-class.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Sophia Patel',
    role: 'Data Scientist',
    quote: 'The project showcase and feedback sessions are a game changer for career growth.',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
];

const features = [
  {
    icon: '🤝',
    title: 'Global Networking',
    desc: 'Connect with AI professionals, students, and mentors from around the world.'
  },
  {
    icon: '💬',
    title: 'Live Discussions',
    desc: 'Join vibrant forums, Q&A, and real-time chat on the latest AI topics.'
  },
  {
    icon: '🎓',
    title: 'Expert-Led Events',
    desc: 'Attend webinars, workshops, and AMAs with industry leaders.'
  },
  {
    icon: '🚀',
    title: 'Project Showcases',
    desc: 'Share your work, get feedback, and collaborate on open-source AI projects.'
  },
  {
    icon: '🌱',
    title: 'Career Growth',
    desc: 'Access job boards, mentorship, and exclusive learning resources.'
  },
];

function Community() {
  const { user } = useContext(AuthContext);
  const [showContact, setShowContact] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleContactOpen = () => {
    setShowContact(true);
    setSent(false);
    setError('');
    setForm({ name: '', email: '', message: '' });
  };
  const handleContactClose = () => setShowContact(false);
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = async e => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      await api.post('/api/community/contact', form);
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send message.');
    } finally {
      setSending(false);
    }
  };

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
          The World’s Best AI Career Community
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 text-center animate-fade-in-up">
          Connect, learn, and grow with passionate AI professionals, mentors, and learners worldwide.
        </p>
        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-fade-in-up">
          {features.map((f, i) => (
            <div key={i} className="backdrop-blur-xl bg-white/10 border-2 border-purple-200 rounded-2xl shadow-2xl p-6 flex flex-col items-center hover:scale-105 transition-transform duration-300">
              <span className="text-4xl mb-2">{f.icon}</span>
              <div className="text-xl font-bold text-purple-200 mb-1">{f.title}</div>
              <div className="text-gray-200 text-center">{f.desc}</div>
            </div>
          ))}
        </div>
        {/* Testimonials */}
        <h2 className="text-2xl font-bold mb-6 text-center text-purple-200 animate-fade-in-up">What Our Members Say</h2>
        <div className="flex flex-wrap justify-center gap-8 animate-fade-in-up">
          {testimonials.map((t, i) => (
            <div key={i} className="backdrop-blur-xl bg-white/10 border-2 border-purple-200 rounded-2xl shadow-2xl p-6 max-w-xs flex flex-col items-center">
              <img src={t.avatar} alt={t.name} className="w-20 h-20 rounded-full mb-4 border-4 border-purple-200 shadow" />
              <div className="text-lg font-semibold text-purple-200 mb-1">{t.name}</div>
              <div className="text-sm text-gray-400 mb-2">{t.role}</div>
              <div className="italic text-gray-200 text-center mb-2">
                “{t.quote}”
              </div>
            </div>
          ))}
        </div>
        {/* Call to Action */}
        <div className="mt-12 flex flex-col items-center animate-fade-in-up gap-4">
          {!user && (
            <a href="/signup" className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold text-lg shadow-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-200 mb-2">
              Join the Community (Sign Up)
            </a>
          )}
          <a href="https://discord.gg/your-invite" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-lg shadow-lg hover:from-cyan-500 hover:to-indigo-500 transition-all duration-200 mb-2">
            Join our Discord Server
          </a>
          <button type="button" onClick={handleContactOpen} className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg shadow-lg hover:from-blue-500 hover:to-green-500 transition-all duration-200 mb-2">
            Contact Community Team
          </button>
          <div className="text-gray-400 text-sm mt-2">It’s free and always will be. You can join via signup, Discord, or contact us for more info.</div>
        </div>

        {/* Contact Form Modal */}
        {showContact && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
              <button onClick={handleContactClose} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl">&times;</button>
              <h3 className="text-2xl font-bold mb-4 text-center text-purple-700">Contact Community Team</h3>
              {sent ? (
                <div className="text-green-600 text-center font-semibold">Message sent! We’ll get back to you soon.</div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                  />
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                    rows={5}
                    required
                  />
                  {error && <div className="text-red-500 text-center font-semibold">{error}</div>}
                  <button type="submit" disabled={sending} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-2 rounded-lg shadow hover:scale-105 transition-all duration-200">
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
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

export default Community;
