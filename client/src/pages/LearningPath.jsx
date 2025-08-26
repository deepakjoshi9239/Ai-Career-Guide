import React, { useState, useEffect } from 'react';
import api from '../api'; // Adjust the import based on your project structure

const LearningPath = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-16 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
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

      <div className="max-w-6xl mx-auto px-4 pt-10 text-center relative z-10">
        {/* Hero Section with Enhanced Animations */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            AI Career Learning Path
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Unlock your future in tech with a personalized, step-by-step roadmap powered by AI intelligence
          </p>
        </div>

        {/* Enhanced Feature Cards with Hover Effects */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-all duration-300"></div>
            <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 transform group-hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-4 animate-bounce">🎯</div>
              <h3 className="text-2xl font-bold text-white mb-4">Why Use a Learning Path?</h3>
              <ul className="text-left text-gray-300 space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  Stay focused and avoid overwhelm
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  Track your progress with clear milestones
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  Access curated resources for every step
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
                  Build a strong portfolio with real projects
                </li>
              </ul>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-all duration-300"></div>
            <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 transform group-hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-4 animate-bounce" style={{animationDelay: '0.5s'}}>🚀</div>
              <h3 className="text-2xl font-bold text-white mb-4">How It Works</h3>
              <ol className="text-left text-gray-300 space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
                  Choose your career goal, timeline, and skills
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
                  Get a custom AI-generated roadmap
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
                  Follow the step-by-step plan and track progress
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">4</div>
                  Land your dream job in tech or AI!
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Interactive Animated Stepper */}
        <div className="flex items-center justify-center gap-8 mb-12">
          {['Set Goal', 'Personalize', 'Get Roadmap'].map((step, index) => (
            <div key={step} className="flex items-center gap-4">
              <div className="flex flex-col items-center group cursor-pointer">
                <div 
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-2 shadow-lg transition-all duration-500 transform ${
                    currentStep === index 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-110 animate-pulse' 
                      : 'bg-white/20 text-gray-400 group-hover:scale-105'
                  }`}
                >
                  {index + 1}
                </div>
                <span className={`text-sm font-medium transition-all duration-300 ${
                  currentStep === index ? 'text-white' : 'text-gray-400'
                }`}>
                  {step}
                </span>
              </div>
              {index < 2 && (
                <div className={`w-16 h-1 rounded-full transition-all duration-500 ${
                  currentStep > index 
                    ? 'bg-gradient-to-r from-purple-400 to-pink-400' 
                    : 'bg-gray-600'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Roadmap Generator Section */}
      <section className="max-w-6xl mx-auto px-4 pt-8 relative z-10">
        <RoadmapGenerator />
      </section>
    </div>
  );
};

const careerGoals = [
  { value: 'Frontend Developer', icon: '💻', color: 'from-blue-500 to-cyan-500' },
  { value: 'Backend Developer', icon: '⚙️', color: 'from-green-500 to-blue-500' },
  { value: 'Full Stack Developer', icon: '🔧', color: 'from-purple-500 to-pink-500' },
  { value: 'Data Scientist', icon: '📊', color: 'from-orange-500 to-red-500' },
  { value: 'AI Engineer', icon: '🤖', color: 'from-purple-500 to-blue-500' },
  { value: 'DevOps Engineer', icon: '🚀', color: 'from-green-500 to-cyan-500' },
  { value: 'Mobile Developer', icon: '📱', color: 'from-pink-500 to-purple-500' },
  { value: 'Cloud Engineer', icon: '☁️', color: 'from-blue-400 to-indigo-500' },
  { value: 'Cybersecurity Specialist', icon: '🛡️', color: 'from-gray-700 to-green-400' },
];

const durations = [
  { value: '3 Months', icon: '⚡', intensity: 'Intensive' },
  { value: '6 Months', icon: '🎯', intensity: 'Balanced' },
  { value: '9 Months', icon: '🌱', intensity: 'Gradual' },
  { value: '12 Months', icon: '🏃', intensity: 'Comprehensive' },
];

const skillsList = [
  { skill: 'HTML & CSS', level: 'Beginner', color: 'bg-orange-500' },
  { skill: 'JavaScript', level: 'Intermediate', color: 'bg-yellow-500' },
  { skill: 'React', level: 'Advanced', color: 'bg-blue-500' },
  { skill: 'Node.js', level: 'Intermediate', color: 'bg-green-500' },
  { skill: 'Python', level: 'Beginner', color: 'bg-purple-500' },
  { skill: 'Java', level: 'Advanced', color: 'bg-red-500' },
  { skill: 'C/C++', level: 'Expert', color: 'bg-gray-500' },
  { skill: 'Databases', level: 'Intermediate', color: 'bg-pink-500' },
];

function RoadmapGenerator() {
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState('');
  const [skills, setSkills] = useState([]);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activePhase, setActivePhase] = useState(null);
  const [savedPlans] = useState([]); // keep for comparison UI, but don't set
  const [showComparison, setShowComparison] = useState(false);

  const handleSkillChange = (skill) => {
    setSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setProgress(0);
    
    // Simulate AI generation with progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + Math.random() * 20;
      });
    }, 200);

    // Simulate API delay
    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      
      const generatedPlan = {
        id: Date.now(),
        goal,
        duration,
        skills,
        difficulty: skills.length > 4 ? 'Advanced' : skills.length > 2 ? 'Intermediate' : 'Beginner',
        estimatedHours: duration === '3 Months' ? 240 : duration === '6 Months' ? 360 : duration === '9 Months' ? 480 : 600,
        phases: generatePhases(goal, duration, skills),
      };
      
      setPlan(generatedPlan);
      setLoading(false);
      setProgress(0);
    }, 2000);
  };

  const generatePhases = (goal, duration, skills) => {
    // Dynamic phase generation based on inputs
    const basePhases = [
      {
        title: 'Phase 1: Foundation Building',
        duration: '25%',
        items: [
          'Master the fundamentals of your chosen technology stack',
          'Build coding habits and establish a learning routine',
          'Create your first portfolio projects',
        ],
        resources: ['MDN Docs', 'FreeCodeCamp', 'Codecademy'],
        color: 'from-purple-500 to-pink-500'
      },
      {
        title: 'Phase 2: Skill Development',
        duration: '35%',
        items: [
          'Deepen technical knowledge in core areas',
          'Learn industry best practices and patterns',
          'Start contributing to open source projects',
        ],
        resources: ['GitHub', 'Stack Overflow', 'YouTube Tutorials'],
        color: 'from-pink-500 to-cyan-500'
      },
      {
        title: 'Phase 3: Project Portfolio',
        duration: '25%',
        items: [
          'Build 3-5 impressive portfolio projects',
          'Focus on real-world applications',
          'Document your learning journey',
        ],
        resources: ['Personal Blog', 'LinkedIn', 'Dev.to'],
        color: 'from-cyan-500 to-blue-500'
      },
      {
        title: 'Phase 4: Career Preparation',
        duration: '15%',
        items: [
          'Optimize resume and LinkedIn profile',
          'Practice technical interviews',
          'Network with professionals in the field',
        ],
        resources: ['LeetCode', 'Glassdoor', 'Tech Meetups'],
        color: 'from-blue-500 to-purple-500'
      },
    ];
    
    return basePhases;
  };

  const savePlan = () => {
    if (plan) {
      // Save to backend
      api.post('/api/roadmap', plan)
        .then(() => {
          alert('Plan saved! You can view it on your dashboard.');
        })
        .catch(() => {
          alert('Failed to save plan.');
        });
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Form Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-white">
            Generate Your AI-Powered Roadmap
          </h2>

          {/* Enhanced Form */}
          <div className="space-y-8">
            {/* Career Goal Selection */}
            <div>
              <label className="block text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🎯</span> Choose Your Career Goal
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {careerGoals.map((career) => (
                  <button
                    key={career.value}
                    type="button"
                    onClick={() => setGoal(career.value)}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      goal === career.value
                        ? `bg-gradient-to-r ${career.color} border-white/50 text-white shadow-lg`
                        : 'bg-white/5 border-white/20 text-gray-300 hover:border-white/40'
                    }`}
                  >
                    <div className="text-3xl mb-2">{career.icon}</div>
                    <div className="font-semibold">{career.value}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selection */}
            <div>
              <label className="block text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">⏱️</span> Select Your Timeline
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {durations.map((dur) => (
                  <button
                    key={dur.value}
                    type="button"
                    onClick={() => setDuration(dur.value)}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      duration === dur.value
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 border-white/50 text-white shadow-lg'
                        : 'bg-white/5 border-white/20 text-gray-300 hover:border-white/40'
                    }`}
                  >
                    <div className="text-2xl mb-1">{dur.icon}</div>
                    <div className="font-semibold text-lg">{dur.value}</div>
                    <div className="text-sm opacity-75">{dur.intensity}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Skills Selection */}
            <div>
              <label className="block text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🛠️</span> Select Your Current Skills
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {skillsList.map((skillObj) => (
                  <button
                    key={skillObj.skill}
                    type="button"
                    onClick={() => handleSkillChange(skillObj.skill)}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      skills.includes(skillObj.skill)
                        ? `${skillObj.color} bg-opacity-20 border-white/50 text-white shadow-lg`
                        : 'bg-white/5 border-white/20 text-gray-300 hover:border-white/40'
                    }`}
                  >
                    <div className="font-semibold text-lg">{skillObj.skill}</div>
                    <div className="text-sm opacity-75">{skillObj.level}</div>
                    {skills.includes(skillObj.skill) && (
                      <div className="mt-2 text-green-400">✓ Selected</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <div className="text-center">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading || !goal || !duration}
                className="group relative px-12 py-4 text-xl font-bold text-white rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <svg className="animate-spin h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating Your Roadmap...
                    </>
                  ) : (
                    <>
                      <span className="text-2xl">🚀</span>
                      Generate My AI Roadmap
                    </>
                  )}
                </div>
              </button>
            </div>

            {/* Progress Bar */}
            {loading && (
              <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Results Section */}
      {plan && (
        <div className="mt-16 max-w-6xl mx-auto">
          {/* Plan Overview */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Your Personalized Roadmap</h3>
                <div className="flex gap-4">
                  <button
                    onClick={savePlan}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-xl border border-green-500/30 hover:bg-green-500/30 transition-all duration-300"
                  >
                    💾 Save Plan
                  </button>
                  <button
                    onClick={() => setShowComparison(!showComparison)}
                    className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/30 hover:bg-blue-500/30 transition-all duration-300"
                  >
                    📊 Compare Plans
                  </button>
                </div>
              </div>

              {/* Plan Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="text-white font-semibold">{plan.goal}</div>
                  <div className="text-gray-400 text-sm">Career Goal</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl mb-2">⏱️</div>
                  <div className="text-white font-semibold">{plan.duration}</div>
                  <div className="text-gray-400 text-sm">Timeline</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-white font-semibold">{plan.difficulty}</div>
                  <div className="text-gray-400 text-sm">Difficulty</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl mb-2">⏰</div>
                  <div className="text-white font-semibold">{plan.estimatedHours}h</div>
                  <div className="text-gray-400 text-sm">Est. Hours</div>
                </div>
              </div>

              {/* Skills Badge */}
              <div className="mb-8">
                <h4 className="text-white font-semibold mb-3">Selected Skills:</h4>
                <div className="flex flex-wrap gap-2">
                  {plan.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 rounded-full border border-purple-500/30 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Phase Cards */}
          <div className="space-y-6">
            {plan.phases.map((phase, index) => (
              <div
                key={index}
                className="group relative cursor-pointer"
                onClick={() => setActivePhase(activePhase === index ? null : index)}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${phase.color} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-all duration-300`}></div>
                <div className={`relative bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 transform transition-all duration-500 ${
                  activePhase === index ? 'scale-105 shadow-2xl' : 'hover:scale-102'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${phase.color} flex items-center justify-center text-white font-bold text-lg`}>
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">{phase.title}</h4>
                        <div className="text-gray-400 text-sm">Duration: {phase.duration} of total time</div>
                      </div>
                    </div>
                    <div className={`transform transition-transform duration-300 ${activePhase === index ? 'rotate-180' : ''}`}>
                      <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  <div className={`overflow-hidden transition-all duration-500 ${
                    activePhase === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="pt-4 border-t border-white/10">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                            <span className="text-lg">📋</span> Learning Objectives
                          </h5>
                          <ul className="space-y-2">
                            {phase.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="flex items-start gap-3 text-gray-300">
                                <div className={`w-2 h-2 bg-gradient-to-r ${phase.color} rounded-full mt-2 animate-pulse`}></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                            <span className="text-lg">📚</span> Recommended Resources
                          </h5>
                          <div className="space-y-2">
                            {phase.resources.map((resource, resIndex) => (
                              <div key={resIndex} className="flex items-center gap-3 text-gray-300">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: `${resIndex * 0.2}s`}}></div>
                                {resource}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Tracking */}
          <div className="mt-12 bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">📈</span> Track Your Progress
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {plan.phases.map((phase, index) => (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-r ${phase.color} flex items-center justify-center text-white font-bold text-lg cursor-pointer transform hover:scale-110 transition-all duration-300`}>
                    {index + 1}
                  </div>
                  <div className="text-white font-medium mb-2">{phase.title.split(':')[1]?.trim() || `Phase ${index + 1}`}</div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className={`bg-gradient-to-r ${phase.color} h-2 rounded-full transition-all duration-1000`} style={{width: '0%'}}></div>
                  </div>
                  <div className="text-gray-400 text-sm mt-2">Not Started</div>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison View */}
          {showComparison && savedPlans.length > 0 && (
            <div className="mt-12 bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl">📊</span> Compare Learning Plans
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-white font-semibold p-4">Plan</th>
                      <th className="text-white font-semibold p-4">Goal</th>
                      <th className="text-white font-semibold p-4">Duration</th>
                      <th className="text-white font-semibold p-4">Skills</th>
                      <th className="text-white font-semibold p-4">Difficulty</th>
                      <th className="text-white font-semibold p-4">Est. Hours</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/10">
                      <td className="p-4 text-cyan-400 font-medium">Current Plan</td>
                      <td className="p-4 text-gray-300">{plan.goal}</td>
                      <td className="p-4 text-gray-300">{plan.duration}</td>
                      <td className="p-4 text-gray-300">{plan.skills.length} skills</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          plan.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                          plan.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {plan.difficulty}
                        </span>
                      </td>
                      <td className="p-4 text-gray-300">{plan.estimatedHours}h</td>
                    </tr>
                    {savedPlans.slice(-3).map((savedPlan, index) => (
                      <tr key={savedPlan.id} className="border-b border-white/10">
                        <td className="p-4 text-purple-400 font-medium">Saved Plan {index + 1}</td>
                        <td className="p-4 text-gray-300">{savedPlan.goal}</td>
                        <td className="p-4 text-gray-300">{savedPlan.duration}</td>
                        <td className="p-4 text-gray-300">{savedPlan.skills.length} skills</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            savedPlan.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                            savedPlan.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {savedPlan.difficulty}
                          </span>
                        </td>
                        <td className="p-4 text-gray-300">{savedPlan.estimatedHours}h</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* AI Insights */}
          <div className="mt-12 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-3xl p-8 border border-purple-500/20">
            <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🤖</span> AI Insights & Recommendations
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-2xl p-6">
                <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <span className="text-lg">💡</span> Personalized Tips
                </h5>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                    Based on your current skills, focus extra time on {skills.length < 3 ? 'fundamental concepts' : 'advanced frameworks'}
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                    Your {duration} timeline is {duration === '3 Months' ? 'ambitious - consider 2-3 hours daily study' : 'well-paced for steady progress'}
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                    {goal} roles are in high demand - focus on building a strong portfolio
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-2xl p-6">
                <h5 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <span className="text-lg">📈</span> Success Metrics
                </h5>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-1">
                      <span>Portfolio Projects</span>
                      <span>0/5</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full" style={{width: '0%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-1">
                      <span>Technical Skills</span>
                      <span>{skills.length}/10</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{width: `${(skills.length/10)*100}%`}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-1">
                      <span>Learning Hours</span>
                      <span>0/{plan.estimatedHours}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" style={{width: '0%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <span>🚀</span> Start Learning
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <span>📱</span> Get Mobile App
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <span>👥</span> Join Community
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <span>📊</span> Track Progress
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center text-white text-2xl hover:scale-110 transform transition-all duration-300 animate-pulse">
          💬
        </button>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translateY(0);
          }
          40%, 43% {
            transform: translateY(-30px);
          }
          70% {
            transform: translateY(-15px);
          }
          90% {
            transform: translateY(-4px);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        /* Glassmorphism effect */
        .backdrop-blur-xl {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7c3aed, #db2777);
        }
      `}</style>
    </div>
  );
}

export default LearningPath;