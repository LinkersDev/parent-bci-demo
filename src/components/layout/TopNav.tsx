import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  MapPin,
  FileCheck,
  AlertCircle,
  Trophy,
  Bus,
  BookOpen,
  X,
  LogOut,
} from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useStudent } from '@/hooks/useStudent';
import { notifications, students } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface TopNavProps {
  sidebarCollapsed: boolean;
  onLogout?: () => void;
  forceMobile?: boolean;
}

export function TopNav({ sidebarCollapsed, onLogout, forceMobile }: TopNavProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { selectedStudent, setSelectedStudent } = useStudent();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [studentOpen, setStudentOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'event': return <MapPin className="w-4 h-4 text-teal-500" />;
      case 'homework': return <BookOpen className="w-4 h-4 text-amber-500" />;
      case 'alert': return <AlertCircle className="w-4 h-4 text-rose-500" />;
      case 'result': return <FileCheck className="w-4 h-4 text-violet-500" />;
      case 'achievement': return <Trophy className="w-4 h-4 text-amber-500" />;
      case 'bus': return <Bus className="w-4 h-4 text-sky-500" />;
      case 'incident': return <AlertCircle className="w-4 h-4 text-orange-500" />;
      default: return <Bell className="w-4 h-4 text-teal-500" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'urgent': return 'bg-rose-500';
      case 'important': return 'bg-amber-500';
      case 'positive': return 'bg-emerald-500';
      default: return 'bg-teal-500';
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 right-0 z-20 h-14 sm:h-20 border-b bg-card/80 backdrop-blur-2xl flex items-center px-3 sm:px-6 gap-2 sm:gap-4 transition-all duration-300',
          !forceMobile && 'lg:left-72',
          !forceMobile && sidebarCollapsed && 'lg:left-20',
          'left-0'
        )}
      >
        <div className="relative flex-1 max-w-md hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search anything..."
            onFocus={() => setSearchOpen(true)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition-all"
          />
        </div>

        <button
          className="lg:hidden p-2 sm:p-2.5 rounded-xl hover:bg-accent transition-colors"
          onClick={() => setSearchOpen(!searchOpen)}
        >
          <Search className="w-5 h-5" />
        </button>

        <div className="flex-1" />

        <button
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="p-2 sm:p-2.5 rounded-xl hover:bg-accent transition-colors"
        >
          <AnimatePresence mode="wait">
            {resolvedTheme === 'dark' ? (
              <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <Sun className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <Moon className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 sm:p-2.5 rounded-xl hover:bg-accent transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-14 z-50 w-[calc(100vw-2rem)] sm:w-96 max-w-96 bg-card border rounded-3xl shadow-2xl overflow-hidden"
                >
                  <div className="p-4 border-b flex items-center justify-between">
                    <h3 className="font-semibold">Notifications</h3>
                    <span className="text-xs text-muted-foreground">{unreadCount} unread</span>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={cn(
                          'flex items-start gap-3 p-4 hover:bg-accent/50 transition-colors border-b last:border-0',
                          !n.read && 'bg-teal-50/50 dark:bg-teal-900/10'
                        )}
                      >
                        <div className="mt-0.5">{getNotifIcon(n.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium">{n.title}</p>
                            <span className={cn('w-1.5 h-1.5 rounded-full', getCategoryColor(n.category))} />
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                          <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                        </div>
                        {!n.read && <div className="w-2 h-2 bg-teal-500 rounded-full mt-1.5 shrink-0" />}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <button
            onClick={() => setStudentOpen(!studentOpen)}
            className="flex items-center gap-1.5 sm:gap-3 pl-1 pr-1.5 sm:pr-2 py-1 sm:py-1.5 rounded-xl hover:bg-accent transition-colors"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-xs sm:text-sm font-bold shadow-lg shadow-teal-500/20">
              {selectedStudent.avatar}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium leading-tight">{selectedStudent.name}</p>
              <p className="text-xs text-muted-foreground">{selectedStudent.grade} · {selectedStudent.class}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
          </button>

          <AnimatePresence>
            {studentOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setStudentOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-14 z-50 w-[calc(100vw-2rem)] sm:w-72 max-w-72 bg-card border rounded-3xl shadow-2xl overflow-hidden"
                >
                  {/* Current Student Header */}
                  <div className="p-4 border-b">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Current Student</p>
                    <button
                      onClick={() => {
                        setStudentOpen(false);
                        navigate(`/student/${selectedStudent.id}`);
                      }}
                      className="flex items-center gap-3 w-full p-3 rounded-2xl bg-teal-50 dark:bg-teal-900/20 hover:bg-teal-100 dark:hover:bg-teal-900/30 transition-colors text-left"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                        {selectedStudent.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{selectedStudent.name}</p>
                        <p className="text-xs text-muted-foreground">{selectedStudent.grade} · {selectedStudent.class}</p>
                      </div>
                      <span className="text-[10px] font-medium text-teal-700 dark:text-teal-300 bg-teal-100 dark:bg-teal-900/40 px-2 py-0.5 rounded-full shrink-0">View Profile</span>
                    </button>
                  </div>

                  {/* Switch Student */}
                  {students.filter((s) => s.id !== selectedStudent.id).length > 0 && (
                    <div className="p-4 border-b">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Switch Student</p>
                      <div className="space-y-1">
                        {students.filter((s) => s.id !== selectedStudent.id).map((s) => (
                          <button
                            key={s.id}
                            onClick={() => {
                              setSelectedStudent(s);
                              setStudentOpen(false);
                              navigate(`/student/${s.id}`);
                            }}
                            className="flex items-center gap-3 w-full p-3 rounded-2xl hover:bg-accent/50 transition-colors text-left"
                          >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                              {s.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium">{s.name}</p>
                              <p className="text-xs text-muted-foreground">{s.grade} · {s.class} · {s.house} House</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Logout */}
                  {onLogout && (
                    <div className="p-4">
                      <button
                        onClick={() => {
                          setStudentOpen(false);
                          onLogout();
                        }}
                        className="flex items-center gap-3 w-full p-3 rounded-2xl hover:bg-rose-50 dark:hover:bg-rose-900/20 text-left transition-colors"
                      >
                        <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/20 flex items-center justify-center">
                          <LogOut className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-rose-700 dark:text-rose-300">Log Out</p>
                          <p className="text-xs text-muted-foreground">Return to login page</p>
                        </div>
                      </button>
                    </div>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl lg:hidden flex flex-col"
          >
            <div className="flex items-center gap-3 p-4 border-b">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search anything..."
                autoFocus
                className="flex-1 bg-transparent text-lg outline-none"
              />
              <button onClick={() => setSearchOpen(false)} className="p-2 rounded-xl hover:bg-accent">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-3">Quick Actions</p>
              <div className="space-y-2">
                {['View Attendance', 'Check Homework', 'Bus Status', 'Exam Results'].map((action) => (
                  <button key={action} className="w-full text-left p-3 rounded-xl hover:bg-accent transition-colors text-sm">
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
