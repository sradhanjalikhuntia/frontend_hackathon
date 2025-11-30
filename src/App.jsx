import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Layout from './components/Layout';
import TeacherDashboard from './pages/TeacherDashboard';
import CreateAssignment from './pages/CreateAssignment';
import StudentDashboard from './pages/StudentDashboard';
import ProjectSubmission from './pages/ProjectSubmission';
import PeerReview from './pages/PeerReview';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, logout } = useAuth();

  if (!user) return <Navigate to="/login" />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/" />;

  return <Layout userRole={user.role} onLogout={logout}>{children}</Layout>;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/teacher/*" element={
            <ProtectedRoute allowedRole="teacher">
              <Routes>
                <Route index element={<TeacherDashboard />} />
                <Route path="create" element={<CreateAssignment />} />
                <Route path="assignments" element={<div>Assignments List</div>} />
              </Routes>
            </ProtectedRoute>
          } />

          <Route path="/student/*" element={
            <ProtectedRoute allowedRole="student">
              <Routes>
                <Route index element={<StudentDashboard />} />
                <Route path="submit" element={<ProjectSubmission />} />
                <Route path="review" element={<PeerReview />} />
                <Route path="projects" element={<div>My Projects</div>} />
              </Routes>
            </ProtectedRoute>
          } />

          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
