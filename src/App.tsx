import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MbaProvider } from './context/MbaContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { FacultyPage } from './pages/FacultyPage';
import { TccPage } from './pages/TccPage';
import { CertificatePage } from './pages/CertificatePage';

export function App() {
  return (
    <MbaProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/grade" element={<CurriculumPage />} />
            <Route path="/cadeira/:courseId" element={<CourseDetailPage />} />
            <Route path="/professores" element={<FacultyPage />} />
            <Route path="/tcc" element={<TccPage />} />
            <Route path="/certificado" element={<CertificatePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MbaProvider>
  );
}

export default App;
