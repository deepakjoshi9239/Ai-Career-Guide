import React, { useState, useEffect } from 'react';
import { Play, Clock, CheckCircle, XCircle, RotateCcw, Brain, Code, Users, Database, Shield, Cloud, Smartphone, Wrench, Target, Star, Trophy, BookOpen, MessageCircle } from 'lucide-react';

const roles = [
  { 
    id: "frontend", 
    name: "Frontend Developer", 
    icon: Code, 
    color: "from-blue-500 to-cyan-500",
    description: "React, Vue, Angular, HTML/CSS, JavaScript"
  },
  { 
    id: "backend", 
    name: "Backend Developer", 
    icon: Database, 
    color: "from-green-500 to-emerald-500",
    description: "Node.js, Python, Java, APIs, Databases"
  },
  { 
    id: "fullstack", 
    name: "Full Stack Developer", 
    icon: Code, 
    color: "from-purple-500 to-indigo-500",
    description: "Frontend + Backend + System Design"
  },
  { 
    id: "datascientist", 
    name: "Data Scientist", 
    icon: Brain, 
    color: "from-orange-500 to-red-500",
    description: "ML, Statistics, Python, R, Analytics"
  },
  { 
    id: "aiengineer", 
    name: "AI Engineer", 
    icon: Brain, 
    color: "from-pink-500 to-purple-500",
    description: "Deep Learning, NLP, Computer Vision"
  },
  { 
    id: "cloud", 
    name: "Cloud Engineer", 
    icon: Cloud, 
    color: "from-sky-500 to-blue-500",
    description: "AWS, Azure, GCP, Kubernetes, Docker"
  },
  { 
    id: "security", 
    name: "Cybersecurity Specialist", 
    icon: Shield, 
    color: "from-red-500 to-pink-500",
    description: "Security, Penetration Testing, Risk Assessment"
  },
  { 
    id: "devops", 
    name: "DevOps Engineer", 
    icon: Wrench, 
    color: "from-yellow-500 to-orange-500",
    description: "CI/CD, Infrastructure, Automation"
  },
  { 
    id: "mobile", 
    name: "Mobile Developer", 
    icon: Smartphone, 
    color: "from-teal-500 to-green-500",
    description: "iOS, Android, React Native, Flutter"
  }
];

const questionTypes = [
  { value: "technical", label: "Technical", icon: Code, color: "bg-blue-100 text-blue-700" },
  { value: "behavioral", label: "Behavioral", icon: Users, color: "bg-green-100 text-green-700" },
  { value: "hr", label: "HR", icon: MessageCircle, color: "bg-purple-100 text-purple-700" },
  { value: "system_design", label: "System Design", icon: Target, color: "bg-orange-100 text-orange-700" },
  { value: "dsa", label: "DSA", icon: Brain, color: "bg-red-100 text-red-700" },
];

// Mock questions database for different domains and difficulty levels
const questionsDB = {
  frontend: {
    beginner: {
      technical: [
        "What is the difference between let, const, and var in JavaScript?",
        "Explain the concept of event bubbling in DOM.",
        "What are semantic HTML elements and why are they important?",
        "How do you center a div horizontally and vertically in CSS?",
        "What is the difference between == and === in JavaScript?"
      ],
      behavioral: [
        "Tell me about a challenging frontend project you worked on.",
        "How do you handle feedback on your code?",
        "Describe a time when you had to learn a new technology quickly."
      ],
      hr: [
        "Why did you choose frontend development?",
        "Where do you see yourself in 5 years?",
        "What motivates you in your work?"
      ]
    },
    intermediate: {
      technical: [
        "Explain the Virtual DOM and how React uses it for performance optimization.",
        "What are React hooks and how do they differ from class components?",
        "How would you optimize the performance of a React application?",
        "Explain the concept of closures in JavaScript with an example.",
        "What is the difference between server-side rendering and client-side rendering?"
      ],
      behavioral: [
        "Describe a time when you disagreed with a design decision.",
        "How do you ensure code quality in your team?",
        "Tell me about a time you had to refactor legacy code."
      ]
    },
    advanced: {
      technical: [
        "Design a state management system for a large-scale React application.",
        "Explain microfrontends architecture and when you would use it.",
        "How would you implement lazy loading and code splitting in a React app?",
        "Describe the differences between various bundlers (Webpack, Rollup, Vite).",
        "How would you handle real-time updates in a frontend application?"
      ],
      system_design: [
        "Design the frontend architecture for a social media platform.",
        "How would you build a scalable component library?",
        "Design a real-time collaborative editor like Google Docs."
      ]
    }
  },
  datascientist: {
    beginner: {
      technical: [
        "What is the difference between supervised and unsupervised learning?",
        "Explain what overfitting is and how to prevent it.",
        "What are the assumptions of linear regression?",
        "Describe the bias-variance tradeoff.",
        "What is cross-validation and why is it important?"
      ],
      behavioral: [
        "Tell me about a data project you're proud of.",
        "How do you explain complex technical concepts to non-technical stakeholders?",
        "Describe a time when your analysis led to a business decision."
      ]
    },
    intermediate: {
      technical: [
        "Compare Random Forest and Gradient Boosting algorithms.",
        "How would you handle missing data in a dataset?",
        "Explain the ROC curve and AUC metric.",
        "What is feature engineering and why is it important?",
        "How do you evaluate the performance of a clustering algorithm?"
      ]
    },
    advanced: {
      technical: [
        "Design an A/B testing framework for a large-scale platform.",
        "How would you build a recommendation system for an e-commerce site?",
        "Explain different techniques for handling imbalanced datasets.",
        "Design a machine learning pipeline for real-time predictions.",
        "How would you detect and handle concept drift in production models?"
      ]
    }
  }
};

export default function InterviewPrep() {
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [level, setLevel] = useState("beginner");
  const [selectedTypes, setSelectedTypes] = useState(["technical"]);
  const [questionCount, setQuestionCount] = useState(5);
  const [currentSession, setCurrentSession] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    total: 0,
    answered: 0,
    timeSpent: 0
  });
  const [startTime, setStartTime] = useState(null);

  const generateQuestions = () => {
    const roleQuestions = questionsDB[selectedRole.id] || questionsDB.frontend;
    const levelQuestions = roleQuestions[level] || roleQuestions.beginner;
    
    let allQuestions = [];
    selectedTypes.forEach(type => {
      const typeQuestions = levelQuestions[type] || [];
      allQuestions = [...allQuestions, ...typeQuestions.map(q => ({ question: q, type }))];
    });
    
    // Shuffle and limit questions
    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    const questions = shuffled.slice(0, questionCount);
    
    setCurrentSession({
      questions,
      role: selectedRole,
      level,
      types: selectedTypes
    });
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
    setStartTime(Date.now());
    setSessionStats({ total: questions.length, answered: 0, timeSpent: 0 });
  };

  const handleAnswerChange = (answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: answer
    }));
    
    if (answer.trim() && !userAnswers[currentQuestionIndex]) {
      setSessionStats(prev => ({ ...prev, answered: prev.answered + 1 }));
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < currentSession.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishSession();
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const finishSession = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000 / 60);
    setSessionStats(prev => ({ ...prev, timeSpent }));
    setShowResults(true);
  };

  const resetSession = () => {
    setCurrentSession(null);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
    setStartTime(null);
  };

  const toggleQuestionType = (type) => {
    setSelectedTypes(prev => {
      if (prev.includes(type)) {
        return prev.length > 1 ? prev.filter(t => t !== type) : prev;
      } else {
        return [...prev, type];
      }
    });
  };

  const getTypeIcon = (type) => {
    const typeObj = questionTypes.find(t => t.value === type);
    return typeObj ? typeObj.icon : Code;
  };

  const getTypeColor = (type) => {
    const typeObj = questionTypes.find(t => t.value === type);
    return typeObj ? typeObj.color : "bg-gray-100 text-gray-700";
  };

  if (showResults) {
    const answeredQuestions = Object.keys(userAnswers).filter(key => userAnswers[key]?.trim()).length;
    const completionRate = Math.round((answeredQuestions / currentSession.questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8 text-center">
            <div className="mb-8">
              <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Session Complete!</h1>
              <p className="text-gray-600">Great job completing your interview preparation session</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-2xl">
                <div className="text-3xl font-bold">{completionRate}%</div>
                <div className="text-blue-100">Completion Rate</div>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-2xl">
                <div className="text-3xl font-bold">{answeredQuestions}/{currentSession.questions.length}</div>
                <div className="text-green-100">Questions Answered</div>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-6 rounded-2xl">
                <div className="text-3xl font-bold">{sessionStats.timeSpent}min</div>
                <div className="text-purple-100">Time Spent</div>
              </div>
            </div>
            
            <div className="bg-white/50 rounded-2xl p-6 mb-8">
              <h3 className="text-xl font-bold mb-4">Your Answers Review</h3>
              <div className="space-y-4 text-left max-h-96 overflow-y-auto">
                {currentSession.questions.map((q, idx) => (
                  <div key={idx} className="border rounded-xl p-4 bg-white/30">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        {idx + 1}
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{q.question}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${getTypeColor(q.type)}`}>
                          {q.type.charAt(0).toUpperCase() + q.type.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="ml-9">
                      {userAnswers[idx] ? (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-green-800">{userAnswers[idx]}</p>
                        </div>
                      ) : (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                          <p className="text-red-600 italic">No answer provided</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex gap-4 justify-center">
              <button
                onClick={resetSession}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-colors font-semibold flex items-center gap-2"
              >
                <RotateCcw size={20} />
                Start New Session
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentSession) {
    const currentQuestion = currentSession.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / currentSession.questions.length) * 100;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl bg-gradient-to-r ${currentSession.role.color} text-white`}>
                  <currentSession.role.icon size={20} />
                </div>
                <div>
                  <h2 className="font-bold text-gray-800">{currentSession.role.name}</h2>
                  <p className="text-sm text-gray-600 capitalize">{currentSession.level} Level</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-800">
                  {currentQuestionIndex + 1}/{currentSession.questions.length}
                </div>
                <p className="text-sm text-gray-600">Questions</p>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div 
                className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Progress: {Math.round(progress)}%</span>
              <span>Answered: {sessionStats.answered}/{sessionStats.total}</span>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-8">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(currentQuestion.type)}`}>
                  {currentQuestion.type.charAt(0).toUpperCase() + currentQuestion.type.slice(1)}
                </span>
                <span className="text-gray-500 text-sm">Question {currentQuestionIndex + 1}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed">
                {currentQuestion.question}
              </h3>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">Your Answer:</label>
              <textarea
                className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring focus:ring-purple-200 transition-colors resize-none"
                placeholder="Type your answer here... Be specific and provide examples where possible."
                value={userAnswers[currentQuestionIndex] || ""}
                onChange={(e) => handleAnswerChange(e.target.value)}
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>{userAnswers[currentQuestionIndex]?.length || 0} characters</span>
                <span>💡 Tip: Structure your answer with examples</span>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={previousQuestion}
                disabled={currentQuestionIndex === 0}
                className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                  currentQuestionIndex === 0
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-500 hover:text-purple-600'
                }`}
              >
                Previous
              </button>
              
              <div className="flex gap-3">
                <button
                  onClick={finishSession}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:from-red-600 hover:to-pink-600 transition-colors font-semibold"
                >
                  Finish Session
                </button>
                <button
                  onClick={nextQuestion}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-colors font-semibold"
                >
                  {currentQuestionIndex === currentSession.questions.length - 1 ? 'Finish' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            AI Interview Preparation
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Practice with domain-specific questions tailored to your role and experience level
          </p>
        </div>

        {/* Role Selection */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Choose Your Role</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div
                key={role.id}
                onClick={() => setSelectedRole(role)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-200 border-2 ${
                  selectedRole.id === role.id
                    ? 'border-purple-500 bg-purple-50 transform scale-105'
                    : 'border-gray-200 bg-white/50 hover:border-purple-300 hover:bg-white/70'
                }`}
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${role.color} text-white mb-3`}>
                  <role.icon size={24} />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{role.name}</h3>
                <p className="text-sm text-gray-600">{role.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Configuration */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Configure Your Session</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Difficulty Level</label>
              <div className="space-y-3">
                {['beginner', 'intermediate', 'advanced'].map((lvl) => (
                  <label key={lvl} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="level"
                      value={lvl}
                      checked={level === lvl}
                      onChange={(e) => setLevel(e.target.value)}
                      className="mr-3 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="capitalize font-medium text-gray-700">{lvl}</span>
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                      lvl === 'beginner' ? 'bg-green-100 text-green-700' :
                      lvl === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {lvl === 'beginner' ? '0-2 years' : lvl === 'intermediate' ? '2-5 years' : '5+ years'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Question Types</label>
              <div className="space-y-3">
                {questionTypes.map((type) => (
                  <label key={type.value} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type.value)}
                      onChange={() => toggleQuestionType(type.value)}
                      className="mr-3 text-purple-600 focus:ring-purple-500 rounded"
                    />
                    <div className="flex items-center gap-2">
                      <type.icon size={16} />
                      <span className="font-medium text-gray-700">{type.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Questions</label>
                <input
                  type="range"
                  min="3"
                  max="15"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-32 accent-purple-600"
                />
                <div className="text-center text-sm font-medium text-purple-600 mt-1">{questionCount}</div>
              </div>
              
              <div className="flex-1"></div>
              
              <button
                onClick={generateQuestions}
                disabled={selectedTypes.length === 0}
                className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center gap-3 ${
                  selectedTypes.length === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 transform hover:scale-105'
                }`}
              >
                <Play size={20} />
                Start Interview Prep
              </button>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
            <Brain className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="font-bold text-gray-800 mb-2">Smart Questions</h3>
            <p className="text-gray-600 text-sm">Domain-specific questions tailored to your role and experience level</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
            <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-bold text-gray-800 mb-2">Timed Practice</h3>
            <p className="text-gray-600 text-sm">Practice under realistic interview conditions with time tracking</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
            <Trophy className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
            <h3 className="font-bold text-gray-800 mb-2">Detailed Review</h3>
            <p className="text-gray-600 text-sm">Review your answers and track your progress across sessions</p>
          </div>
        </div>
      </div>
    </div>
  );
}