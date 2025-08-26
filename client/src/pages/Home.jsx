import { useEffect, useRef, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../components/AuthProvider';

const statsData = [
	{ label: 'Active Students', value: 15000 },
	{ label: 'Expert Mentors', value: 500 },
	{ label: 'Job Success Rate', value: 92, isPercent: true },
	{ label: 'Average Salary', value: 125000, isMoney: true },
];

const coursesData = [
	{
		title: 'Machine Learning Fundamentals',
		description: 'Master the core concepts of ML with hands-on Python projects',
		duration: '8 weeks',
		level: 'Beginner',
		students: 2500,
		rating: 4.9,
		color: 'from-blue-500 to-cyan-500'
	},
	{
		title: 'Deep Learning & Neural Networks',
		description: 'Build and deploy neural networks for real-world applications',
		duration: '12 weeks',
		level: 'Intermediate',
		students: 1800,
		rating: 4.8,
		color: 'from-purple-500 to-pink-500'
	},
	{
		title: 'AI Ethics & Governance',
		description: 'Navigate the ethical landscape of AI development and deployment',
		duration: '6 weeks',
		level: 'All Levels',
		students: 1200,
		rating: 4.7,
		color: 'from-green-500 to-teal-500'
	}
];

const testimonialsData = [
	{
		name: 'Sarah Chen',
		role: 'Machine Learning Engineer at Google',
		content: 'The structured approach and real-world projects helped me transition from software development to ML engineering in just 6 months!',
		image: '👩‍💻',
		rating: 5
	},
	{
		name: 'Marcus Rodriguez',
		role: 'AI Research Scientist at OpenAI',
		content: 'The mentorship program was invaluable. Having direct access to industry experts accelerated my learning exponentially.',
		image: '👨‍🔬',
		rating: 5
	},
	{
		name: 'Priya Patel',
		role: 'Data Scientist at Meta',
		content: 'From zero coding experience to landing my dream job at Meta. The curriculum is comprehensive and the support is unmatched.',
		image: '👩‍💼',
		rating: 5
	}
];

const roadmapSteps = [
	{
		phase: 'Foundation',
		title: 'Build Your AI Fundamentals',
		description: 'Master Python, statistics, and basic machine learning concepts',
		duration: '2-3 months',
		icon: '🏗️'
	},
	{
		phase: 'Specialization',
		title: 'Choose Your AI Track',
		description: 'Deep dive into ML, NLP, Computer Vision, or Robotics',
		duration: '3-4 months',
		icon: '🎯'
	},
	{
		phase: 'Application',
		title: 'Build Portfolio Projects',
		description: 'Create impressive projects that showcase your skills',
		duration: '2-3 months',
		icon: '🚀'
	},
	{
		phase: 'Career',
		title: 'Land Your Dream Job',
		description: 'Interview prep, resume optimization, and job placement',
		duration: '1-2 months',
		icon: '💼'
	}
];

const Home = () => {
	const [counts, setCounts] = useState(statsData.map(() => 0));
	const [currentTestimonial, setCurrentTestimonial] = useState(0);
	const [isVisible, setIsVisible] = useState({});
	const observerRef = useRef();
	const navigate = useNavigate();
	const { user } = useContext(AuthContext);

	useEffect(() => {
		const durations = [600, 600, 600, 600];
		const increments = statsData.map((stat, i) => Math.ceil(stat.value / (durations[i] / 16)));
		const intervals = statsData.map((stat, i) =>
			setInterval(() => {
				setCounts((prev) => {
					const next = [...prev];
					if (next[i] < stat.value) {
						next[i] = Math.min(next[i] + increments[i], stat.value);
					}
					return next;
				});
			}, 16)
		);
		return () => intervals.forEach(clearInterval);
	}, []);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
		}, 5000);
		return () => clearInterval(interval);
	}, []);

	useEffect(() => {
		observerRef.current = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					setIsVisible(prev => ({
						...prev,
						[entry.target.id]: entry.isIntersecting
					}));
				});
			},
			{ threshold: 0.1 }
		);

		return () => observerRef.current?.disconnect();
	}, []);

	const observeElement = (element) => {
		if (element && observerRef.current) {
			observerRef.current.observe(element);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pb-16 relative overflow-hidden">
			{/* Enhanced Animated background elements */}
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
				<div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed"></div>
				<div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-pink-400 to-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow"></div>
				<div className="absolute top-1/2 right-1/6 w-80 h-80 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-reverse"></div>
			</div>

			{/* Enhanced Floating particles */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				{[...Array(30)].map((_, i) => (
					<div
						key={i}
						className="absolute rounded-full opacity-10"
						style={{
							width: `${Math.random() * 6 + 2}px`,
							height: `${Math.random() * 6 + 2}px`,
							backgroundColor: ['#ffffff', '#a855f7', '#ec4899', '#06b6d4'][Math.floor(Math.random() * 4)],
							left: `${Math.random() * 100}%`,
							top: `${Math.random() * 100}%`,
							animationDelay: `${Math.random() * 15}s`,
							animation: 'sparkle 15s infinite ease-in-out',
						}}
					/>
				))}
			</div>

			{/* Hero Section - Enhanced */}
			<section className="max-w-6xl mx-auto px-4 pt-16">
				<div className="rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 p-12 md:p-20 flex flex-col items-center justify-center text-white text-center shadow-2xl animate-fade-in-up relative overflow-hidden">
					{/* Hero background animation */}
					<div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 animate-gradient-shift"></div>
					
					<div className="relative z-10">
						<div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/20 mb-6 animate-bounce-subtle">
							<span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
								🚀 Join 15,000+ AI Professionals
							</span>
						</div>
						
						<h1 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent leading-tight">
							Welcome to AI Career Guide
						</h1>
						<p className="text-xl md:text-2xl font-medium mb-8 max-w-3xl mx-auto drop-shadow text-gray-100">
							Master AI skills, build projects, and launch your dream career in artificial intelligence with personalized learning paths
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<button
								className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-white font-semibold px-8 py-4 rounded-xl shadow-lg text-lg border border-white/20 transform hover:scale-105 hover:shadow-2xl"
								onClick={() => {
									if (user) {
										navigate('/dashboard');
									} else {
										navigate('/login');
									}
								}}
							>
								Start Learning Today
							</button>
							<button
								className="bg-white/10 hover:bg-white/20 transition-all duration-300 text-white font-semibold px-8 py-4 rounded-xl shadow-lg text-lg border border-white/30 backdrop-blur-sm transform hover:scale-105"
								onClick={() => {
									if (user) {
										navigate('/courses');
									} else {
										navigate('/login');
									}
								}}
							>
								Explore Courses
							</button>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Section - Same as before */}
			<section className="max-w-6xl mx-auto px-4 pt-12">
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
					{statsData.map((stat, i) => (
						<div
							key={i}
							className="bg-white/80 rounded-2xl shadow-lg flex flex-col items-center justify-center py-10 px-4 text-center border border-white/20 hover:shadow-2xl transition-all duration-300 animate-fade-in-up transform hover:scale-105"
							style={{ animationDelay: `${i * 100}ms` }}
						>
							<div className="text-3xl md:text-4xl font-extrabold text-purple-600 mb-2">
								{stat.isMoney ? `$${counts[i].toLocaleString()}` : stat.isPercent ? `${counts[i]}%` : counts[i].toLocaleString()}
							</div>
							<div className="text-base md:text-lg text-gray-500 font-medium">{stat.label}</div>
						</div>
					))}
				</div>
			</section>

			{/* Popular Courses Section - New */}
			<section 
				id="courses"
				ref={observeElement}
				className="max-w-6xl mx-auto px-4 pt-20"
			>
				<div className="text-center mb-12">
					<div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/20 mb-6">
						<span className="text-sm font-semibold text-blue-400">Featured Courses</span>
					</div>
					<h2 className="text-3xl md:text-5xl font-extrabold text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
						Popular AI Courses
					</h2>
					<p className="text-lg text-gray-200 max-w-2xl mx-auto">
						Choose from our most popular courses designed by industry experts
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{coursesData.map((course, i) => (
						<div
							key={i}
							className={`backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-3xl animate-slide-up ${
								isVisible.courses ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
							}`}
							style={{ animationDelay: `${i * 150}ms` }}
						>
							<div className={`h-2 bg-gradient-to-r ${course.color} rounded-full mb-6`}></div>
							
							<div className="flex items-center justify-between mb-4">
								<span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm font-medium">
									{course.level}
								</span>
								<div className="flex items-center space-x-1">
									<span className="text-yellow-400">⭐</span>
									<span className="text-white font-semibold">{course.rating}</span>
								</div>
							</div>

							<h3 className="text-xl font-bold text-white mb-3">{course.title}</h3>
							<p className="text-gray-300 mb-6">{course.description}</p>

							<div className="flex justify-between items-center mb-6">
								<div className="flex items-center space-x-4 text-sm text-gray-400">
									<span>⏱️ {course.duration}</span>
									<span>👥 {course.students.toLocaleString()}</span>
								</div>
							</div>

							<button
								className={`w-full bg-gradient-to-r ${course.color} text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105`}
								onClick={() => {
									// Map course title to courseId for navigation
									let courseId = '';
									if (course.title.includes('Machine Learning')) courseId = 'ml-foundations';
									else if (course.title.includes('Deep Learning')) courseId = 'deep-learning';
									else if (course.title.includes('AI Ethics')) courseId = 'ai-ethics';
									else courseId = 'ml-foundations'; // fallback
									if (user) {
										navigate(`/courses/${courseId}`);
									} else {
										navigate('/signup');
									}
								}}
							>
								Explore Course
							</button>
						</div>
					))}
				</div>
			</section>

			{/* Learning Roadmap Section - New */}
			<section 
				id="roadmap"
				ref={observeElement}
				className="max-w-6xl mx-auto px-4 pt-20"
			>
				<div className="text-center mb-12">
					<div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-teal-500/20 border border-white/20 mb-6">
						<span className="text-sm font-semibold text-green-400">Your Journey</span>
					</div>
					<h2 className="text-3xl md:text-5xl font-extrabold text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
						AI Career Roadmap
					</h2>
					<p className="text-lg text-gray-200 max-w-2xl mx-auto">
						Follow our proven 4-phase roadmap to success in AI
					</p>
				</div>

				<div className="relative">
					{/* Connection line */}
					<div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block"></div>
					
					{roadmapSteps.map((step, i) => (
						<div
							key={i}
							className={`flex items-center mb-16 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} transition-all duration-700 ${
								isVisible.roadmap ? 'opacity-100 translate-x-0' : `opacity-0 ${i % 2 === 0 ? '-translate-x-8' : 'translate-x-8'}`
							}`}
							style={{ animationDelay: `${i * 200}ms` }}
						>
							<div className={`flex-1 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
								<div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300">
									<div className="flex items-center mb-4">
										<div className="text-4xl mr-4">{step.icon}</div>
										<div>
											<div className="text-sm font-semibold text-purple-400 mb-1">{step.phase}</div>
											<h3 className="text-2xl font-bold text-white">{step.title}</h3>
										</div>
									</div>
									<p className="text-gray-300 mb-4">{step.description}</p>
									<div className="flex items-center justify-between">
										<span className="text-sm text-gray-400">Duration: {step.duration}</span>
										{/* <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
											{i + 1}
										</div> */}
									</div>
								</div>
							</div>
							
							{/* Center circle for desktop */}
							<div className="hidden md:flex w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full items-center justify-center text-white font-bold z-10 shadow-lg">
								{i + 1}
							</div>
							
							<div className="flex-1"></div>
						</div>
					))}
				</div>
			</section>

			{/* Testimonials Section - New */}
			<section 
				id="testimonials"
				ref={observeElement}
				className="max-w-6xl mx-auto px-4 pt-20"
			>
				<div className="text-center mb-12">
					<div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-white/20 mb-6">
						<span className="text-sm font-semibold text-pink-400">Success Stories</span>
					</div>
					<h2 className="text-3xl md:text-5xl font-extrabold text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
						What Our Students Say
					</h2>
				</div>

				<div className="relative h-80 overflow-hidden">
					{testimonialsData.map((testimonial, i) => (
						<div
							key={i}
							className={`absolute inset-0 transition-all duration-700 transform ${
								i === currentTestimonial 
									? 'opacity-100 translate-x-0' 
									: i < currentTestimonial 
									? 'opacity-0 -translate-x-full' 
									: 'opacity-0 translate-x-full'
							}`}
						>
							<div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-12 shadow-2xl h-full flex flex-col justify-center items-center text-center">
								<div className="text-6xl mb-6">{testimonial.image}</div>
								<div className="flex mb-4">
									{[...Array(testimonial.rating)].map((_, j) => (
										<span key={j} className="text-yellow-400 text-2xl">⭐</span>
									))}
								</div>
								<p className="text-xl text-gray-200 mb-6 max-w-3xl italic">
									"{testimonial.content}"
								</p>
								<div>
									<h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
									<p className="text-purple-400">{testimonial.role}</p>
								</div>
							</div>
						</div>
					))}
				</div>

				<div className="flex justify-center mt-8 space-x-2">
					{testimonialsData.map((_, i) => (
						<button
							key={i}
							onClick={() => setCurrentTestimonial(i)}
							className={`w-3 h-3 rounded-full transition-all duration-300 ${
								i === currentTestimonial 
									? 'bg-purple-500 w-8' 
									: 'bg-white/30 hover:bg-white/50'
							}`}
						/>
					))}
				</div>
			</section>

			{/* Feature Section - Enhanced */}
			<section 
				id="features"
				ref={observeElement}
				className="max-w-6xl mx-auto px-4 pt-20"
			>
				<div className="flex justify-center mb-6">
					<button className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 text-lg transform hover:scale-105">
						Why Choose Us
					</button>
				</div>
				<h2 className="text-3xl md:text-5xl font-extrabold text-center mb-4 text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
					Everything You Need to Succeed
				</h2>
				<p className="text-lg md:text-xl text-gray-200 text-center mb-12 max-w-3xl mx-auto">
					Our comprehensive platform provides structured learning, hands-on projects, and career support to ensure your success in AI.
				</p>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{/* Enhanced Card 1 */}
					<div className={`backdrop-blur-xl bg-white/10 border-2 border-green-200/30 rounded-2xl shadow-2xl p-8 flex flex-col transition-all duration-700 hover:transform hover:scale-105 hover:shadow-3xl ${
						isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
					}`}>
						<div className="flex items-center mb-6">
							<span className="bg-green-500/20 p-4 rounded-xl mr-4 flex items-center justify-center border border-green-500/30" style={{ width: '64px', height: '64px' }}>
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-green-400">
									<circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
									<circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
									<circle cx="12" cy="12" r="2" fill="currentColor" />
								</svg>
							</span>
							<span className="text-2xl font-bold text-white">Structured Learning Path</span>
						</div>
						<p className="text-gray-200 leading-relaxed flex-grow">
							Follow our carefully designed curriculum that takes you from zero to AI expert. Each module builds upon the previous one, ensuring solid foundation and progressive skill development.
						</p>
						<div className="mt-6 pt-4 border-t border-white/10">
							<div className="flex items-center text-sm text-green-400">
								<span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
								Progress tracking included
							</div>
						</div>
					</div>

					{/* Enhanced Card 2 */}
					<div className={`backdrop-blur-xl bg-white/10 border-2 border-blue-200/30 rounded-2xl shadow-2xl p-8 flex flex-col transition-all duration-700 hover:transform hover:scale-105 hover:shadow-3xl ${
						isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
					}`} style={{ animationDelay: '100ms' }}>
						<div className="flex items-center mb-6">
							<span className="bg-blue-500/20 p-4 rounded-xl mr-4 flex items-center justify-center border border-blue-500/30" style={{ width: '64px', height: '64px' }}>
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-blue-400">
									<rect x="4" y="7" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
									<path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" fill="none" />
									<path d="M4 13h16" stroke="currentColor" strokeWidth="2" />
								</svg>
							</span>
							<span className="text-2xl font-bold text-white">Real-World Projects</span>
						</div>
						<p className="text-gray-200 leading-relaxed flex-grow">
							Work on industry-relevant projects that you can showcase in your portfolio. Gain practical experience with the latest tools and technologies used by top AI companies.
						</p>
						<div className="mt-6 pt-4 border-t border-white/10">
							<div className="flex items-center text-sm text-blue-400">
								<span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
								GitHub portfolio integration
							</div>
						</div>
					</div>

					{/* Enhanced Card 3 */}
					<div className={`backdrop-blur-xl bg-white/10 border-2 border-purple-200/30 rounded-2xl shadow-2xl p-8 flex flex-col transition-all duration-700 hover:transform hover:scale-105 hover:shadow-3xl ${
						isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
					}`} style={{ animationDelay: '200ms' }}>
						<div className="flex items-center mb-6">
							<span className="bg-purple-500/20 p-4 rounded-xl mr-4 flex items-center justify-center border border-purple-500/30" style={{ width: '64px', height: '64px' }}>
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-purple-400">
									<path strokeLinecap="round" strokeLinejoin="round" d="M8 13l-3.5-3.5a2.121 2.121 0 0 1 3-3L12 8.5l4.5-4.5a2.121 2.121 0 1 1 3 3L16 13m-8 0l3 3a2.121 2.121 0 0 0 3 0l3-3" />
								</svg>
							</span>
							<span className="text-2xl font-bold text-white">Career Support</span>
						</div>
						<p className="text-gray-200 leading-relaxed flex-grow">
							Get guidance from AI experts, resume reviews, and interview preparation to help you land your dream job in AI. Our career services have a 92% success rate.
						</p>
						<div className="mt-6 pt-4 border-t border-white/10">
							<div className="flex items-center text-sm text-purple-400">
								<span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
								1-on-1 mentorship available
							</div>
						</div>
					</div>
				</div>
			</section>


			{/* Enhanced styles */}
			<style jsx>{`
				@keyframes float {
					0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
					33% { transform: translateY(-25px) rotate(5deg); opacity: 0.3; }
					66% { transform: translateY(15px) rotate(-3deg); opacity: 0.4; }
				}
				@keyframes float-delayed {
					0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
					33% { transform: translateY(20px) rotate(-4deg); opacity: 0.35; }
					66% { transform: translateY(-15px) rotate(2deg); opacity: 0.3; }
				}
				@keyframes float-slow {
					0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.15; }
					50% { transform: translateY(-30px) rotate(8deg); opacity: 0.25; }
				}
				@keyframes float-reverse {
					0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
					50% { transform: translateY(35px) rotate(-6deg); opacity: 0.4; }
				}
				@keyframes sparkle {
					0%, 100% { transform: translateY(0px) scale(1) rotate(0deg); opacity: 0.1; }
					25% { transform: translateY(-20px) scale(1.2) rotate(90deg); opacity: 0.3; }
					50% { transform: translateY(-40px) scale(0.8) rotate(180deg); opacity: 0.2; }
					75% { transform: translateY(-20px) scale(1.1) rotate(270deg); opacity: 0.25; }
				}
				@keyframes gradient-shift {
					0%, 100% { background-position: 0% 50%; }
					50% { background-position: 100% 50%; }
				}
				@keyframes bounce-subtle {
					0%, 100% { transform: translateY(0px); }
					50% { transform: translateY(-5px); }
				}
				@keyframes fade-in-up {
					from { opacity: 0; transform: translateY(30px); }
					to { opacity: 1; transform: translateY(0); }
				}
				@keyframes slide-up {
					from { opacity: 0; transform: translateY(50px); }
					to { opacity: 1; transform: translateY(0); }
				}
				
				.animate-float {
					animation: float 12s infinite ease-in-out;
				}
				.animate-float-delayed {
					animation: float-delayed 14s infinite ease-in-out 2s;
				}
				.animate-float-slow {
					animation: float-slow 16s infinite ease-in-out 1s;
				}
				.animate-float-reverse {
					animation: float-reverse 13s infinite ease-in-out 3s;
				}
				.animate-gradient-shift {
					background-size: 200% 200%;
					animation: gradient-shift 8s ease infinite;
				}
				.animate-bounce-subtle {
					animation: bounce-subtle 3s infinite ease-in-out;
				}
				.animate-fade-in-up {
					animation: fade-in-up 0.8s ease-out forwards;
				}
				.animate-slide-up {
					animation: slide-up 0.6s ease-out forwards;
				}
			`}</style>
		</div>
	);
};

export default Home;