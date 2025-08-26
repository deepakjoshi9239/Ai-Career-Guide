import React, { useState, useEffect } from 'react';
import { ChevronLeft, Play, Clock, Users, Award, BookOpen, CheckCircle, Star, Download, Share2 } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

const courseData = {
  'ml-foundations': {
    title: 'Machine Learning Foundations',
    description: 'Learn the basics of machine learning, including supervised and unsupervised learning, model evaluation, and core algorithms.',
    duration: '8 weeks',
    difficulty: 'Beginner',
    students: 15420,
    rating: 4.8,
    instructor: 'Dr. Sarah Chen',
    price: '$99',
    curriculum: [
      { title: 'Introduction to Machine Learning', duration: '45 min', type: 'video', completed: true, description: 'Overview of ML concepts and applications' },
      { title: 'Supervised vs Unsupervised Learning', duration: '52 min', type: 'video', completed: true, description: 'Understanding different learning paradigms' },
      { title: 'Regression & Classification', duration: '1h 15min', type: 'video', completed: false, description: 'Core ML algorithms and techniques' },
      { title: 'Model Evaluation & Metrics', duration: '38 min', type: 'video', completed: false, description: 'Measuring model performance' },
      { title: 'Mini Project: Build a Simple ML Model', duration: '2h 30min', type: 'project', completed: false, description: 'Hands-on implementation project' }
    ],
    skills: ['Python', 'Scikit-learn', 'Data Analysis', 'Statistical Learning']
  },
  'deep-learning': {
    title: 'Deep Learning & Neural Networks',
    description: 'Dive into neural networks, backpropagation, CNNs, RNNs, and modern deep learning frameworks.',
    duration: '12 weeks',
    difficulty: 'Advanced',
    students: 8930,
    rating: 4.9,
    instructor: 'Prof. Michael Zhang',
    price: '$149',
    curriculum: [
      { title: 'Neural Network Basics', duration: '1h 20min', type: 'video', completed: false, description: 'Fundamentals of neural networks' },
      { title: 'Backpropagation & Optimization', duration: '1h 45min', type: 'video', completed: false, description: 'Training neural networks effectively' },
      { title: 'Convolutional Neural Networks (CNNs)', duration: '2h 10min', type: 'video', completed: false, description: 'Deep learning for computer vision' },
      { title: 'Recurrent Neural Networks (RNNs)', duration: '1h 55min', type: 'video', completed: false, description: 'Sequential data processing' },
      { title: 'Mini Project: Image Classifier', duration: '4h 00min', type: 'project', completed: false, description: 'Build a CNN-based image classifier' }
    ],
    skills: ['TensorFlow', 'PyTorch', 'CNN', 'RNN', 'Computer Vision']
  },
  'nlp': {
    title: 'Natural Language Processing',
    description: 'Master text processing, embeddings, transformers, and build real-world NLP applications.',
    duration: '10 weeks',
    difficulty: 'Intermediate',
    students: 11200,
    rating: 4.7,
    instructor: 'Dr. Priya Singh',
    price: '$129',
    curriculum: [
      { title: 'Text Preprocessing & Tokenization', duration: '1h 00min', type: 'video', completed: false, description: 'Cleaning and preparing text data' },
      { title: 'Word Embeddings & Vectorization', duration: '1h 20min', type: 'video', completed: false, description: 'Representing text as vectors' },
      { title: 'Sequence Models', duration: '1h 30min', type: 'video', completed: false, description: 'RNNs and LSTMs for text' },
      { title: 'Transformers & Attention', duration: '2h 00min', type: 'video', completed: false, description: 'Modern NLP architectures' },
      { title: 'Mini Project: Text Classifier', duration: '3h 00min', type: 'project', completed: false, description: 'Build a sentiment analysis model' }
    ],
    skills: ['NLP', 'Transformers', 'Text Classification', 'Embeddings']
  },
  'cv': {
    title: 'Computer Vision',
    description: 'Explore image processing, object detection, and state-of-the-art vision models.',
    duration: '9 weeks',
    difficulty: 'Intermediate',
    students: 9800,
    rating: 4.6,
    instructor: 'Dr. Alex Kim',
    price: '$119',
    curriculum: [
      { title: 'Image Processing Basics', duration: '1h 10min', type: 'video', completed: false, description: 'Fundamentals of image processing' },
      { title: 'Object Detection', duration: '1h 40min', type: 'video', completed: false, description: 'Detecting objects in images' },
      { title: 'Transfer Learning for Vision', duration: '1h 30min', type: 'video', completed: false, description: 'Using pre-trained models' },
      { title: 'State-of-the-Art Vision Models', duration: '2h 00min', type: 'video', completed: false, description: 'Latest advances in CV' },
      { title: 'Mini Project: Object Detector', duration: '3h 00min', type: 'project', completed: false, description: 'Build an object detection system' }
    ],
    skills: ['OpenCV', 'Object Detection', 'Transfer Learning', 'Vision Models']
  },
  'ai-ethics': {
    title: 'AI Ethics & Responsible AI',
    description: 'Understand fairness, bias, explainability, and the societal impact of AI systems.',
    duration: '6 weeks',
    difficulty: 'Beginner',
    students: 7200,
    rating: 4.5,
    instructor: 'Dr. Emily Carter',
    price: '$89',
    curriculum: [
      { title: 'Introduction to AI Ethics', duration: '40 min', type: 'video', completed: false, description: 'Ethical principles in AI' },
      { title: 'Fairness & Bias in AI', duration: '1h 00min', type: 'video', completed: false, description: 'Detecting and mitigating bias' },
      { title: 'Explainable AI', duration: '1h 10min', type: 'video', completed: false, description: 'Making AI models interpretable' },
      { title: 'Societal Impact of AI', duration: '1h 20min', type: 'video', completed: false, description: 'AI and society' },
      { title: 'Mini Project: AI Ethics Case Study', duration: '2h 00min', type: 'project', completed: false, description: 'Analyze a real-world AI ethics scenario' }
    ],
    skills: ['Ethics', 'Bias Mitigation', 'Explainability', 'AI Policy']
  },
  'ai-career': {
    title: 'AI Career & Portfolio',
    description: 'Build your AI portfolio, prepare for interviews, and learn how to land your dream job.',
    duration: '5 weeks',
    difficulty: 'Beginner',
    students: 13400,
    rating: 4.7,
    instructor: 'Ms. Linda Brown',
    price: '$79',
    curriculum: [
      { title: 'Building an AI Portfolio', duration: '1h 00min', type: 'video', completed: false, description: 'Showcasing your AI work' },
      { title: 'Resume & LinkedIn for AI', duration: '1h 10min', type: 'video', completed: false, description: 'Optimizing your resume and LinkedIn' },
      { title: 'Interview Preparation', duration: '1h 30min', type: 'video', completed: false, description: 'Preparing for AI job interviews' },
      { title: 'Networking in AI', duration: '1h 00min', type: 'video', completed: false, description: 'Building your professional network' },
      { title: 'Mini Project: Portfolio Website', duration: '2h 00min', type: 'project', completed: false, description: 'Create your own AI portfolio website' }
    ],
    skills: ['Portfolio', 'Interview Prep', 'Networking', 'Personal Branding']
  }
};

function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [enrollmentStatus, setEnrollmentStatus] = useState('not-enrolled');
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [isAnimating, setIsAnimating] = useState(false);

  const course = courseData[courseId];

  useEffect(() => {
    setIsAnimating(true);
    setCompletedLessons(new Set()); // reset progress when switching course
    const timer = setTimeout(() => setIsAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [courseId]);

  const handleLessonToggle = (index) => {
    if (enrollmentStatus !== 'enrolled') return;
    const newCompleted = new Set(completedLessons);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedLessons(newCompleted);
  };

  const progressPercentage = course ? (completedLessons.size / course.curriculum.length) * 100 : 0;

  const handleEnroll = () => {
    setShowEnrollModal(false);
    setEnrollmentStatus('enrolled');
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700 border-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Course Not Found</h2>
          <button 
            onClick={() => navigate('/courses')} 
            className="text-purple-600 hover:text-purple-800 underline transition-colors"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header Navigation */}
      <div className="bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/courses')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ChevronLeft size={20} />
              Back to Courses
            </button>
          </div>
        </div>
      </div>

      <div className={`max-w-6xl mx-auto px-4 py-8 transition-all duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        {/* Hero Section */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8 mb-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(course.difficulty)}`}>
                  {course.difficulty}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-gray-500">({course.students.toLocaleString()} students)</span>
                </div>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
                {course.title}
              </h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">{course.description}</p>
              
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} />
                  <span>{course.curriculum.length} lessons</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-2xl">
                <div className="text-3xl font-bold mb-2">{course.price}</div>
                <div className="text-purple-200 mb-4">One-time payment</div>
                
                {enrollmentStatus === 'enrolled' ? (
                  <div className="space-y-3">
                    <div className="bg-white/20 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Progress</span>
                        <span className="text-sm font-medium">{Math.round(progressPercentage)}%</span>
                      </div>
                      <div className="bg-white/20 rounded-full h-2">
                        <div 
                          className="bg-white rounded-full h-2 transition-all duration-500"
                          style={{ width: `${progressPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <button className="w-full bg-white text-purple-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                      <Play size={18} />
                      Continue Learning
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setShowEnrollModal(true)}
                    className="w-full bg-white text-purple-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Enroll Now
                  </button>
                )}
              </div>
              
              <div className="flex gap-2">
                <button className="flex-1 bg-white/50 hover:bg-white/70 border border-gray-200 text-gray-700 py-2 rounded-xl transition-colors flex items-center justify-center gap-2">
                  <Share2 size={16} />
                  Share
                </button>
                <button className="flex-1 bg-white/50 hover:bg-white/70 border border-gray-200 text-gray-700 py-2 rounded-xl transition-colors flex items-center justify-center gap-2">
                  <Download size={16} />
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-8">
              <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
              <div className="space-y-4">
                {course.curriculum.map((lesson, index) => (
                  <div 
                    key={index}
                    className={`border rounded-xl p-4 transition-all hover:shadow-md cursor-pointer ${
                      completedLessons.has(index) ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
                    } ${enrollmentStatus !== 'enrolled' ? 'opacity-60' : ''}`}
                    onClick={() => handleLessonToggle(index)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        completedLessons.has(index) 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {completedLessons.has(index) ? <CheckCircle size={16} /> : index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                        <p className="text-gray-600 text-sm">{lesson.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">{lesson.duration}</div>
                        <div className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
                          lesson.type === 'project' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {lesson.type}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6">
              <h3 className="text-lg font-bold mb-4">Instructor</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-semibold">
                  {course.instructor.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold">{course.instructor}</div>
                  <div className="text-sm text-gray-600">AI/ML Expert</div>
                </div>
              </div>
              <p className="text-sm text-gray-600">Experienced researcher with 10+ years in machine learning and deep learning.</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6">
              <h3 className="text-lg font-bold mb-4">Skills You'll Learn</h3>
              <div className="flex flex-wrap gap-2">
                {course.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enrollment Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-4">Enroll in {course.title}</h3>
            <p className="text-gray-600 mb-6">Get lifetime access to all course materials and projects.</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowEnrollModal(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleEnroll}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-colors"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CourseDetails;