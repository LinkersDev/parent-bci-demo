import { useState } from 'react';
import { Routes, Route, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopNav } from '@/components/layout/TopNav';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Dashboard } from '@/pages/Dashboard';
import { Attendance } from '@/pages/Attendance';
import { ClassReports } from '@/pages/ClassReports';
import { BusInfo } from '@/pages/BusInfo';
import { ExamResults } from '@/pages/ExamResults';
import { Homework } from '@/pages/Homework';
import { LessonPlans } from '@/pages/LessonPlans';
import { Incidents } from '@/pages/Incidents';
import { Notifications } from '@/pages/Notifications';
import { StudentProfile } from '@/pages/StudentProfile';
import { Presentation } from '@/pages/Presentation';
import { Login } from '@/pages/Login';
import { SplashScreen } from '@/components/SplashScreen';
import { LogoutOutro } from '@/components/LogoutOutro';
import { StudentProvider, useStudent } from '@/hooks/useStudent';
import { ScrollToTop } from '@/components/ScrollToTop';
import { cn } from '@/lib/utils';

function AuthenticatedLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showOutro, setShowOutro] = useState(false);
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { selectedStudent } = useStudent();
  const isMobileView = searchParams.get('view') === 'mobile';

  const handleLogout = () => {
    setShowOutro(true);
  };

  const handleOutroComplete = () => {
    localStorage.removeItem('bci_auth');
    setShowOutro(false);
    window.location.reload();
  };

  if (showOutro) {
    return <LogoutOutro onComplete={handleOutroComplete} />;
  }

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-background">
        <Sidebar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          forceMobile={isMobileView}
        />
        <TopNav sidebarCollapsed={sidebarCollapsed} onLogout={handleLogout} forceMobile={isMobileView} />
        <main
          className={cn(
            'min-h-screen transition-all duration-300',
            isMobileView ? 'pt-14 pb-20' : 'pt-14 sm:pt-20 pb-20 sm:pb-0',
            !isMobileView && 'lg:pl-72',
            !isMobileView && sidebarCollapsed && 'lg:pl-20'
          )}
        >
          <div className={isMobileView ? 'p-3' : 'p-3 sm:p-6 lg:p-8'}>
            <AnimatePresence mode="wait">
              <PageWrapper key={`${location.pathname}-${selectedStudent.id}`}>
                <Routes location={location}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/attendance" element={<Attendance />} />
                  <Route path="/reports" element={<ClassReports />} />
                  <Route path="/bus" element={<BusInfo />} />
                  <Route path="/exams" element={<ExamResults />} />
                  <Route path="/homework" element={<Homework />} />
                  <Route path="/lessons" element={<LessonPlans />} />
                  <Route path="/incidents" element={<Incidents />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/student/:id" element={<StudentProfile />} />
                  <Route path="/presentation" element={<Presentation />} />
                </Routes>
              </PageWrapper>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(() => {
    const skip = sessionStorage.getItem('skip_splash');
    if (skip) {
      sessionStorage.removeItem('skip_splash');
      return false;
    }
    return true;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('bci_auth') === 'true';
  });

  const handleLogin = () => {
    localStorage.setItem('bci_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const location = useLocation();

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (!isAuthenticated && location.pathname !== '/presentation') {
    return <Login onLogin={handleLogin} />;
  }

  if (location.pathname === '/presentation') {
    return <Presentation />;
  }

  return (
    <StudentProvider>
      <AuthenticatedLayout />
    </StudentProvider>
  );
}

export default App;
