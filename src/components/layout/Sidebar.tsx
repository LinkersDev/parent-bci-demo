import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  FileText,
  Bus,
  GraduationCap,
  BookOpen,
  ClipboardList,
  AlertTriangle,
  Bell,
  X,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Attendance', icon: CalendarDays, path: '/attendance' },
  { label: 'ClassPoints', icon: FileText, path: '/reports' },
  { label: 'Bus Info', icon: Bus, path: '/bus' },
  { label: 'Exam Results', icon: GraduationCap, path: '/exams' },
  { label: 'Homework', icon: BookOpen, path: '/homework' },
  { label: 'Lesson Plans', icon: ClipboardList, path: '/lessons' },
  { label: 'Incidents', icon: AlertTriangle, path: '/incidents' },
  { label: 'Notifications', icon: Bell, path: '/notifications' },
];

const bottomNavItems = [
  { label: 'Home', icon: LayoutDashboard, path: '/' },
  { label: 'Attend', icon: CalendarDays, path: '/attendance' },
  { label: 'Homework', icon: BookOpen, path: '/homework' },
  { label: 'Exams', icon: GraduationCap, path: '/exams' },
];

const moreNavItems = [
  { label: 'ClassPoints', icon: FileText, path: '/reports' },
  { label: 'Bus Info', icon: Bus, path: '/bus' },
  { label: 'Lesson Plans', icon: ClipboardList, path: '/lessons' },
  { label: 'Incidents', icon: AlertTriangle, path: '/incidents' },
  { label: 'Notifications', icon: Bell, path: '/notifications' },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
  forceMobile?: boolean;
}

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen, forceMobile }: SidebarProps) {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        className={cn(
          'fixed left-0 top-0 z-50 h-screen border-r bg-background transition-all duration-300 flex flex-col',
          collapsed ? 'w-20' : 'w-72',
          forceMobile ? '-translate-x-full' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className={cn('flex items-center h-20 border-b px-6', collapsed && 'justify-center px-3')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="ml-3 overflow-hidden whitespace-nowrap"
              >
                <h1 className="font-bold text-lg leading-tight">BCI</h1>
                <p className="text-xs text-muted-foreground">Parent Portal</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center rounded-xl px-3 py-3 transition-all duration-200 group relative',
                  isActive
                    ? 'bg-gradient-to-r from-teal-500/10 to-emerald-500/10 text-teal-700 dark:text-teal-300 font-medium'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                  collapsed && 'justify-center'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-to-b from-teal-500 to-emerald-500"
                  />
                )}
                <item.icon className={cn('w-5 h-5 shrink-0', isActive && 'text-teal-600 dark:text-teal-400')} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="ml-3 text-sm whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center h-12 border-t hover:bg-accent transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </motion.aside>

      {/* Mobile Bottom Navigation */}
      <div className={cn('fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl border-t safe-area-bottom', forceMobile ? 'flex' : 'flex lg:hidden')}>
        <div className="flex items-center justify-around w-full h-16 px-1">
          {bottomNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMoreOpen(false)}
                className="flex flex-col items-center gap-0.5 flex-1 py-2 transition-all"
              >
                <div className={cn('w-8 h-8 flex items-center justify-center rounded-full transition-all', isActive ? 'bg-teal-500 dark:bg-teal-600' : '')}>
                  <item.icon className={cn('w-4 h-4 transition-colors', isActive ? 'text-white' : 'text-muted-foreground')} />
                </div>
                <span className={cn('text-[10px] font-medium transition-colors', isActive ? 'text-teal-600 dark:text-teal-400' : 'text-muted-foreground')}>
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* More button */}
          <button
            onClick={() => setMoreOpen(!moreOpen)}
            className="flex flex-col items-center gap-0.5 flex-1 py-2 transition-all"
          >
            <div className={cn('w-8 h-8 flex items-center justify-center rounded-full transition-all', moreOpen ? 'bg-teal-500 dark:bg-teal-600' : '')}>
              <LayoutGrid className={cn('w-4 h-4 transition-colors', moreOpen ? 'text-white' : 'text-muted-foreground')} />
            </div>
            <span className={cn('text-[10px] font-medium', moreOpen ? 'text-teal-600 dark:text-teal-400' : 'text-muted-foreground')}>More</span>
          </button>
        </div>
      </div>

      {/* More Sheet Backdrop */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn('fixed inset-0 bg-black/30 z-40', forceMobile ? 'block' : 'block lg:hidden')}
            onClick={() => setMoreOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* More Bottom Sheet */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className={cn('fixed bottom-16 left-0 right-0 z-50 bg-card border-t rounded-t-3xl shadow-2xl', forceMobile ? 'block' : 'block lg:hidden')}
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">All Sections</p>
                <button onClick={() => setMoreOpen(false)} className="p-1.5 rounded-lg hover:bg-accent">
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {moreNavItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMoreOpen(false)}
                      className={cn(
                        'flex flex-col items-center gap-2 p-3 rounded-2xl transition-all',
                        isActive
                          ? 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400'
                          : 'hover:bg-accent text-muted-foreground'
                      )}
                    >
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', isActive ? 'bg-teal-100 dark:bg-teal-900/40' : 'bg-muted/50')}>
                        <item.icon className={cn('w-5 h-5', isActive ? 'text-teal-600 dark:text-teal-400' : 'text-muted-foreground')} />
                      </div>
                      <span className="text-[11px] font-medium text-center leading-tight">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
