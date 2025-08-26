import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Signup from './pages/Signup';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import About from './pages/About';
import LearningPath from './pages/LearningPath';
import { AuthProvider } from './components/AuthProvider';
import ChatbaseWidgetControl from './components/ChatbaseWidgetControl';
import ProtectedRoute from './components/ProtectedRoute';
import CoursePage from './pages/CoursePage';
import CourseDetails from './pages/CourseDetails';
import RoadmapDashboard from './pages/RoadmapDashboard';
import ChatPage from './pages/ChatPage';
import ProfilePage from './pages/ProfilePage';
import Community from './pages/Community';

import Roadmap from './pages/Roadmap';
import InterviewPrep from './pages/InterviewPrep';


function App() {
  return (
    <AuthProvider>
      <Router>
  <Header />
  <ChatbaseWidgetControl />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/learning-path" element={
            <ProtectedRoute>
              <LearningPath />
            </ProtectedRoute>
          } />
          <Route path="/courses" element={
            <ProtectedRoute>
              <CoursePage />
            </ProtectedRoute>
          } />
          <Route path="/courses/:courseId" element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          } />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <RoadmapDashboard />
            </ProtectedRoute>
          } />
          <Route path="/chat" element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          } />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
          <Route path="/roadmap/:id" element={
            <ProtectedRoute>
              <Roadmap />
            </ProtectedRoute>
          } />
          <Route path="/interview-prep" element={
            <ProtectedRoute>
              <InterviewPrep />
            </ProtectedRoute>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
