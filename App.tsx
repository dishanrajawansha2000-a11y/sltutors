
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import TeacherDetail from './views/TeacherDetail';
import Marketing from './views/Marketing';
import AdminLogin from './views/AdminLogin';
import AdminDashboard from './views/AdminDashboard';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('is_admin_logged_in') === 'true';
  });

  const handleLogin = (status: boolean) => {
    setIsAdmin(status);
    localStorage.setItem('is_admin_logged_in', status.toString());
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar isAdmin={isAdmin} onLogout={() => handleLogin(false)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/teacher/:id" element={<TeacherDetail />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route 
              path="/admin/login" 
              element={isAdmin ? <Navigate to="/admin/dashboard" /> : <AdminLogin onLogin={handleLogin} />} 
            />
            <Route 
              path="/admin/dashboard" 
              element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin/login" />} 
            />
          </Routes>
        </main>
        <AIChatBot />
        <Footer />
      </div>
    </Router>
  );
};

export default App;
