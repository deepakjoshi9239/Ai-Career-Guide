import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

const careerGoals = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'AI Engineer',
  'DevOps Engineer',
  'Mobile Developer',
];
const durations = [
  '3 Months',
  '6 Months',
  '9 Months',
  '12 Months',
];
const skillsList = [
  'HTML & CSS',
  'JavaScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'C/C++',
  'Databases',
];


const Roadmap = () => {
  const { id } = useParams();
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState('');
  const [skills, setSkills] = useState([]);
  const [plan, setPlan] = useState(null);
  const [steps, setSteps] = useState([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setLoading(true);
      api.get(`/api/roadmap/${id}`)
        .then(res => {
          const rm = res.data.roadmap;
          setGoal(rm.goal);
          setDuration(rm.timeline);
          setSkills(rm.currentSkills);
          setSteps(rm.steps);
          setProgress(rm.progress?.percent || 0);
          setPlan({
            goal: rm.goal,
            duration: rm.timeline,
            skills: rm.currentSkills,
            phases: rm.steps.map(step => ({
              _id: step._id,
              title: step.title,
              description: step.description,
              status: step.status,
              resources: step.resources ? step.resources.map(r => r.title) : [],
            })),
          });
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSkillChange = (skill) => {
    setSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPlan({
      goal,
      duration,
      skills,
      phases: [
        {
          title: 'Phase 1: Fundamentals (Week 1–4)',
          items: [
            'Learn HTML & CSS (Semantic HTML, Flexbox, Grid, Responsive Design)',
            'Basics of JavaScript (ES6) – variables, functions, arrays, objects',
            'Build 2 Mini Projects: Personal Portfolio (static version), Responsive Landing Page',
          ],
          resources: [
            'MDN Docs (HTML/CSS/JS)',
            'FreeCodeCamp “Responsive Web Design”',
          ],
        },
        {
          title: 'Phase 2: Advanced JavaScript (Week 5–8)',
          items: [
            'DOM Manipulation, Events, Fetch API',
            'Async/Await & Promises',
            'JavaScript ES6+ features (Spread, Rest, Destructuring)',
            'Build 2 Projects: Weather App (API Integration), To-Do List with LocalStorage',
          ],
          resources: [
            'JavaScript.info',
            '“Eloquent JavaScript” (Book)',
          ],
        },
        {
          title: 'Phase 3: Frontend Framework (Week 9–14)',
          items: [
            'Learn React.js (Components, Props, State, Hooks, Context API)',
            'React Router, Axios (API calls)',
            'State management (Redux or Zustand basics)',
            'Build 3 Projects: Blog Website (React Router), Expense Tracker (with charts), E-Commerce Frontend (cart, filters)',
          ],
          resources: [
            'React Docs',
            'Net Ninja React Tutorials',
          ],
        },
        {
          title: 'Phase 4: Backend Basics (Week 15–18)',
          items: [
            'Learn Node.js & Express.js basics',
            'REST APIs (CRUD operations)',
            'MongoDB basics (Schemas, Models, Queries)',
            'Build Project: Simple Blog API + Connect with your React frontend',
          ],
          resources: [
            'MongoDB University free course',
            'Node.js Crash Course (Traversy Media)',
          ],
        },
        {
          title: 'Phase 5: Deployment & Resume Projects (Week 19–24)',
          items: [
            'Learn Deployment (Netlify, Vercel, Render, Railway)',
            'Authentication (JWT / Firebase)',
            'Build Final Projects for Resume: Full-Stack E-Commerce Website, Job Portal or Hospital Appointment System',
          ],
          resources: [
            'Netlify / Vercel Docs',
            'FreeCodeCamp Full-Stack Tutorials',
          ],
        },
      ],
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-16 relative overflow-hidden flex flex-col items-center justify-center">
      {/* Animated background particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      {/* Floating gradient orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>

      <div className="max-w-4xl mx-auto px-4 pt-10 text-center relative z-10 w-full">
        {/* Interview Prep Button */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => navigate('/interview-prep')}
            className="px-6 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl shadow hover:from-blue-500 hover:to-green-500 transition-all duration-200 font-semibold text-lg"
          >
            🚀 Get Interview Preparation
          </button>
        </div>
        <div className="transition-all duration-1000 opacity-100 translate-y-0">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            Your AI Career Roadmap
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Review your personalized, step-by-step plan and track your progress below.
          </p>
        </div>

        {plan && (
          <div className="mt-10 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                <div className="flex flex-wrap gap-4">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30 text-base font-semibold">
                    🎯 {plan.goal}
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30 text-base font-semibold">
                    ⏳ {plan.duration}
                  </span>
                  {plan.skills.length > 0 && (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30 text-base font-semibold">
                      🛠️ {plan.skills.join(', ')}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-48">
                    <div className="text-xs text-gray-300 mb-1">Overall Progress</div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-700" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="text-sm text-white mt-1 font-bold">{progress}%</div>
                  </div>
                </div>
              </div>
              <div className="space-y-8">
                {steps.map((step, idx) => (
                  <div key={step._id || idx} className="bg-white/10 rounded-2xl p-6 border border-white/10 shadow animate-fade-in-up flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">{idx + 1}</span>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">{step.title}</h4>
                        <div className="text-gray-300 text-sm mb-2">{step.description}</div>
                        {/* Dynamic Resources */}
                        <div className="flex flex-wrap gap-2 mb-2">
                          {step.resources && step.resources.length > 0 && (
                            <span className="font-semibold text-purple-300">Resources:</span>
                          )}
                          {step.resources && step.resources.map((res, i) => (
                            res.url ? (
                              <a
                                key={i}
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2 py-1 bg-blue-900/30 text-blue-200 rounded-full text-xs border border-blue-400/30 hover:underline hover:text-blue-400 transition-colors duration-200"
                              >
                                {res.title || res.url}
                              </a>
                            ) : (
                              <span key={i} className="px-2 py-1 bg-blue-900/30 text-blue-200 rounded-full text-xs border border-blue-400/30">
                                {res.title ? res.title : typeof res === 'string' ? res : ''}
                              </span>
                            )
                          ))}
                        </div>
                        {/* Dynamic Projects */}
                        {step.projects && step.projects.length > 0 && (
                          <div className="mt-2">
                            <span className="font-semibold text-green-300">Projects:</span>
                            <ul className="mt-1 space-y-2">
                              {step.projects.map((proj, j) => (
                                <li key={j} className="bg-green-900/20 border border-green-400/20 rounded-lg p-3 text-left">
                                  <div className="font-bold text-green-200 mb-1">{proj.title}</div>
                                  <div className="text-green-100 text-sm mb-1">{proj.brief}</div>
                                  {proj.details && (
                                    <div className="text-green-200 text-xs mb-1"><b>Details:</b> {proj.details}</div>
                                  )}
                                  {proj.acceptanceCriteria && proj.acceptanceCriteria.length > 0 && (
                                    <ul className="list-disc list-inside text-green-300 text-xs ml-2 mb-1">
                                      {proj.acceptanceCriteria.map((ac, k) => (
                                        <li key={k}>{ac}</li>
                                      ))}
                                    </ul>
                                  )}
                                  {proj.links && proj.links.length > 0 && (
                                    <div className="mb-1">
                                      <span className="font-semibold text-blue-300">Project Links:</span>
                                      <ul className="list-disc list-inside ml-4">
                                        {proj.links.map((link, lidx) => (
                                          <li key={lidx}>
                                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline hover:text-blue-400">{link.title || link.url}</a>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  {proj.aiTips && (
                                    <div className="text-purple-200 text-xs mt-1"><b>AI Tip:</b> {proj.aiTips}</div>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4 md:mt-0">
                      <input
                        type="checkbox"
                        checked={step.status === 'done'}
                        onChange={async (e) => {
                          const newStatus = e.target.checked ? 'done' : 'todo';
                          await api.patch(`/api/roadmap/${id}/step`, { stepId: step._id, status: newStatus });
                          // Refetch roadmap to update progress and steps
                          const res = await api.get(`/api/roadmap/${id}`);
                          const rm = res.data.roadmap;
                          setSteps(rm.steps);
                          setProgress(rm.progress?.percent || 0);
                        }}
                        className="w-6 h-6 accent-green-500 border-2 border-white/30 rounded-lg focus:ring-2 focus:ring-green-400 transition-all duration-200"
                      />
                      <span className={`ml-2 text-sm font-semibold ${step.status === 'done' ? 'text-green-400' : 'text-gray-400'}`}>{step.status === 'done' ? 'Completed' : 'Mark as Done'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.7s cubic-bezier(0.23, 1, 0.32, 1) both;
        }
      `}</style>
    </div>
  );
};

export default Roadmap;
