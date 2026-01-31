import React, { useState } from 'react';
import { LoginPage } from '@/app/components/LoginPage';
import { CertificatePage } from '@/app/components/CertificatePage';
import { Student } from '@/app/data/students';
import { Toaster } from 'sonner';

export default function App() {
  const [currentUser, setCurrentUser] = useState<Student | null>(null);

  const handleLogin = (student: Student) => {
    setCurrentUser(student);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="antialiased text-gray-900 bg-white">
      <Toaster position="top-right" richColors />
      {currentUser ? (
        <CertificatePage student={currentUser} onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}
