import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, CheckCircle2, Circle, Clock, AlertCircle,
  BookOpen, ChevronRight, ArrowLeft, X, Eye, User,
  Calculator, FlaskConical, BookMarked, Globe, Monitor, ScrollText,
  Palette, Moon, Dumbbell, Scroll, Languages,
  type LucideIcon,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const subjectConfig: Record<string, { color: string; bg: string; border: string; iconBg: string; badge: string }> = {
  Mathematics: {
    color: 'text-teal-700 dark:text-teal-300',
    bg: 'bg-gradient-to-br from-teal-50 to-teal-100/40 dark:from-teal-900/30 dark:to-teal-900/10',
    border: 'border-teal-200 dark:border-teal-800',
    iconBg: 'bg-teal-100 dark:bg-teal-900/50',
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200',
  },
  Science: {
    color: 'text-emerald-700 dark:text-emerald-300',
    bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100/40 dark:from-emerald-900/30 dark:to-emerald-900/10',
    border: 'border-emerald-200 dark:border-emerald-800',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
  },
  English: {
    color: 'text-amber-700 dark:text-amber-300',
    bg: 'bg-gradient-to-br from-amber-50 to-amber-100/40 dark:from-amber-900/30 dark:to-amber-900/10',
    border: 'border-amber-200 dark:border-amber-800',
    iconBg: 'bg-amber-100 dark:bg-amber-900/50',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  },
  'Social Studies': {
    color: 'text-rose-700 dark:text-rose-300',
    bg: 'bg-gradient-to-br from-rose-50 to-rose-100/40 dark:from-rose-900/30 dark:to-rose-900/10',
    border: 'border-rose-200 dark:border-rose-800',
    iconBg: 'bg-rose-100 dark:bg-rose-900/50',
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
  },
  ICT: {
    color: 'text-violet-700 dark:text-violet-300',
    bg: 'bg-gradient-to-br from-violet-50 to-violet-100/40 dark:from-violet-900/30 dark:to-violet-900/10',
    border: 'border-violet-200 dark:border-violet-800',
    iconBg: 'bg-violet-100 dark:bg-violet-900/50',
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200',
  },
  Arabic: {
    color: 'text-sky-700 dark:text-sky-300',
    bg: 'bg-gradient-to-br from-sky-50 to-sky-100/40 dark:from-sky-900/30 dark:to-sky-900/10',
    border: 'border-sky-200 dark:border-sky-800',
    iconBg: 'bg-sky-100 dark:bg-sky-900/50',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200',
  },
  Art: {
    color: 'text-orange-700 dark:text-orange-300',
    bg: 'bg-gradient-to-br from-orange-50 to-orange-100/40 dark:from-orange-900/30 dark:to-orange-900/10',
    border: 'border-orange-200 dark:border-orange-800',
    iconBg: 'bg-orange-100 dark:bg-orange-900/50',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200',
  },
  Islamic: {
    color: 'text-green-700 dark:text-green-300',
    bg: 'bg-gradient-to-br from-green-50 to-green-100/40 dark:from-green-900/30 dark:to-green-900/10',
    border: 'border-green-200 dark:border-green-800',
    iconBg: 'bg-green-100 dark:bg-green-900/50',
    badge: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200',
  },
  PE: {
    color: 'text-red-700 dark:text-red-300',
    bg: 'bg-gradient-to-br from-red-50 to-red-100/40 dark:from-red-900/30 dark:to-red-900/10',
    border: 'border-red-200 dark:border-red-800',
    iconBg: 'bg-red-100 dark:bg-red-900/50',
    badge: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  },
  Quran: {
    color: 'text-indigo-700 dark:text-indigo-300',
    bg: 'bg-gradient-to-br from-indigo-50 to-indigo-100/40 dark:from-indigo-900/30 dark:to-indigo-900/10',
    border: 'border-indigo-200 dark:border-indigo-800',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/50',
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200',
  },
  Somali: {
    color: 'text-fuchsia-700 dark:text-fuchsia-300',
    bg: 'bg-gradient-to-br from-fuchsia-50 to-fuchsia-100/40 dark:from-fuchsia-900/30 dark:to-fuchsia-900/10',
    border: 'border-fuchsia-200 dark:border-fuchsia-800',
    iconBg: 'bg-fuchsia-100 dark:bg-fuchsia-900/50',
    badge: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/40 dark:text-fuchsia-200',
  },
};

const subjectIcons: Record<string, LucideIcon> = {
  Mathematics: Calculator,
  Science: FlaskConical,
  English: BookMarked,
  'Social Studies': Globe,
  ICT: Monitor,
  Arabic: ScrollText,
  Art: Palette,
  Islamic: Moon,
  PE: Dumbbell,
  Quran: Scroll,
  Somali: Languages,
};

const defaultCfg = { color: 'text-slate-700 dark:text-slate-300', bg: 'bg-slate-50', border: 'border-slate-200', iconBg: 'bg-slate-100', badge: 'bg-slate-100 text-slate-700' };

const statusConfig = {
  pending: { icon: Circle, color: 'text-slate-400', label: 'Pending', badge: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300' },
  'in-progress': { icon: Clock, color: 'text-amber-500', label: 'In Progress', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' },
  completed: { icon: CheckCircle2, color: 'text-emerald-500', label: 'Completed', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' },
  overdue: { icon: AlertCircle, color: 'text-rose-500', label: 'Overdue', badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300' },
};

export function Homework() {
  const { selectedStudent } = useStudent();
  const { homework: homeworkTasks } = getStudentData(selectedStudent.id);
  const subjects = Array.from(new Set(homeworkTasks.map((t) => t.subject)));
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSubject(null);
    setLightbox(null);
  }, [selectedStudent.id]);

  const subjectTasks = selectedSubject ? homeworkTasks.filter((t) => t.subject === selectedSubject) : [];
  const cfg = selectedSubject ? (subjectConfig[selectedSubject] ?? defaultCfg) : defaultCfg;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* ── Header ── */}
      <AnimatePresence mode="wait">
        {selectedSubject ? (
          <motion.div
            key="subject-header"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => setSelectedSubject(null)}
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Subjects
            </button>
            <span className="text-muted-foreground">/</span>
            <div className="flex items-center gap-2">
              {(() => { const Icon = subjectIcons[selectedSubject] ?? BookOpen; return <Icon className={cn('w-5 h-5', cfg.color)} />; })()}
              <h1 className={cn('text-xl sm:text-2xl font-bold', cfg.color)}>{selectedSubject}</h1>
            </div>
          </motion.div>
        ) : (
          <motion.div key="main-header" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Homework</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Select a subject to view assignments</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Subject Grid ── */}
      <AnimatePresence mode="wait">
        {!selectedSubject && (
          <motion.div
            key="subject-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
          >
            {subjects.map((subject, i) => {
              const tasks = homeworkTasks.filter((t) => t.subject === subject);
              const pendingCount = tasks.filter((t) => t.status === 'pending' || t.status === 'in-progress').length;
              const overdueCount = tasks.filter((t) => t.status === 'overdue').length;
              const completedCount = tasks.filter((t) => t.status === 'completed').length;
              const teacher = tasks[0]?.teacher ?? '';
              const sCfg = subjectConfig[subject] ?? defaultCfg;

              return (
                <motion.div
                  key={subject}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <Card
                    className={cn('cursor-pointer hover:shadow-xl transition-all duration-300 group border', sCfg.border)}
                    onClick={() => setSelectedSubject(subject)}
                  >
                    <CardContent className={cn('p-5 rounded-xl', sCfg.bg)}>
                      {/* Icon + Subject name + chevron */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', sCfg.iconBg)}>
                            {(() => { const Icon = subjectIcons[subject] ?? BookOpen; return <Icon className={cn('w-5 h-5', sCfg.color)} />; })()}
                          </div>
                          <h2 className={cn('text-base font-bold leading-tight', sCfg.color)}>{subject}</h2>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-4 flex items-center gap-1">
                        <User className="w-3 h-3 shrink-0" />
                        {teacher}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {pendingCount > 0 && (
                          <Badge variant="outline" className="text-xs border-amber-200 text-amber-700 dark:text-amber-300 dark:border-amber-700">
                            {pendingCount} pending
                          </Badge>
                        )}
                        {overdueCount > 0 && (
                          <Badge variant="outline" className="text-xs border-rose-200 text-rose-700 dark:text-rose-300 dark:border-rose-700">
                            {overdueCount} overdue
                          </Badge>
                        )}
                        {completedCount > 0 && (
                          <Badge variant="outline" className="text-xs border-emerald-200 text-emerald-700 dark:text-emerald-300 dark:border-emerald-700">
                            {completedCount} done
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {tasks.length} assignment{tasks.length !== 1 ? 's' : ''}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* ── Homework List for Selected Subject ── */}
        {selectedSubject && (
          <motion.div
            key="task-list"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            {subjectTasks.map((task, i) => {
              const statusCfg = statusConfig[task.status as keyof typeof statusConfig];
              const StatusIcon = statusCfg.icon;

              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.07 * i }}
                >
                  <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
                    <CardContent className="p-5 sm:p-6">

                      {/* Task header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <StatusIcon className={cn('w-5 h-5 shrink-0', statusCfg.color)} />
                          <h3 className="font-semibold text-base sm:text-lg leading-snug">{task.title}</h3>
                        </div>
                        <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap shrink-0', statusCfg.badge)}>
                          {statusCfg.label}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{task.details}</p>

                      {/* Due date + Teacher */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                          <span className="text-muted-foreground">Due </span>
                          <span className="font-medium">
                            {new Date(task.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <BookOpen className="w-4 h-4 text-muted-foreground shrink-0" />
                          <span className="font-medium">{task.teacher}</span>
                        </div>
                      </div>

                      {/* Textbook image */}
                      {task.imageUrl && (
                        <div className="border-t pt-4">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                            Reference Image
                          </p>
                          <div
                            className="relative group/img cursor-pointer rounded-xl overflow-hidden border shadow-sm"
                            onClick={() => setLightbox(task.imageUrl!)}
                          >
                            <img
                              src={task.imageUrl}
                              alt={task.title}
                              className="w-full h-48 object-cover transition-transform duration-300 group-hover/img:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/30 transition-all flex items-center justify-center">
                              <div className="opacity-0 group-hover/img:opacity-100 transition-opacity bg-white/90 rounded-full p-3 shadow-lg">
                                <Eye className="w-5 h-5 text-slate-700" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Image Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              alt="Homework attachment"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2.5 hover:bg-black/70 transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
