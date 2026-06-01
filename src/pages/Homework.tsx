import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Paperclip, CheckCircle2, Circle, Clock, AlertCircle, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { homeworkTasks } from '@/data/mockData';
import { cn } from '@/lib/utils';

const filters = ['All', 'Pending', 'In Progress', 'Completed', 'Overdue'];

const subjectColors: Record<string, string> = {
  Mathematics: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-200',
  Science: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200',
  English: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200',
  'Social Studies': 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200',
  ICT: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-200',
  Arabic: 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-200',
};

const statusConfig = {
  pending: { icon: Circle, color: 'text-slate-500', badge: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' },
  'in-progress': { icon: Clock, color: 'text-amber-500', badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800' },
  completed: { icon: CheckCircle2, color: 'text-emerald-500', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800' },
  overdue: { icon: AlertCircle, color: 'text-rose-500', badge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800' },
};

export function Homework() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? homeworkTasks
    : homeworkTasks.filter((t) => t.status === activeFilter.toLowerCase().replace(' ', '-'));

  const completed = homeworkTasks.filter((t) => t.status === 'completed').length;
  const overdue = homeworkTasks.filter((t) => t.status === 'overdue').length;
  const pending = homeworkTasks.filter((t) => t.status === 'pending').length;
  const progress = Math.round((completed / homeworkTasks.length) * 100);

  const dueToday = homeworkTasks.filter((t) => {
    const today = new Date().toISOString().split('T')[0];
    return t.dueDate === today;
  });

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Homework Center</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage assignments, track progress, and stay on top of deadlines</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {[
          { label: 'Due Today', value: dueToday.length, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
          { label: 'Pending', value: pending, icon: Circle, color: 'text-slate-500', bg: 'bg-slate-50 dark:bg-slate-800' },
          { label: 'Overdue', value: overdue, icon: AlertCircle, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
          { label: 'Completed', value: completed, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }}>
            <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
              <CardContent className="p-3 sm:p-5 flex items-center gap-3">
                <div className={cn('w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0', stat.bg)}>
                  <stat.icon className={cn('w-4 h-4 sm:w-5 sm:h-5', stat.color)} />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Overall Completion</p>
                <p className="text-2xl font-bold">{completed} of {homeworkTasks.length} assignments</p>
              </div>
              <div className="w-16 h-16 rounded-full border-[3px] border-emerald-500 flex items-center justify-center">
                <span className="text-lg font-bold">{progress}%</span>
              </div>
            </div>
            <Progress value={progress} className="h-2.5" />
          </CardContent>
        </Card>
      </motion.div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              'px-4 py-2.5 rounded-xl text-sm font-medium transition-all',
              activeFilter === filter
                ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/20'
                : 'bg-card border hover:bg-accent shadow-sm'
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((task) => {
            const StatusIcon = statusConfig[task.status as keyof typeof statusConfig].icon;
            return (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className={cn(subjectColors[task.subject] || 'bg-slate-100')}>{task.subject}</Badge>
                      <StatusIcon className={cn('w-5 h-5', statusConfig[task.status as keyof typeof statusConfig].color)} />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{task.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{task.details}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> Due {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                      {task.attachments > 0 && (
                        <span className="flex items-center gap-1">
                          <Paperclip className="w-4 h-4" /> {task.attachments}
                        </span>
                      )}
                    </div>
                    {task.progress > 0 && task.progress < 100 && (
                      <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{task.progress}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all"
                            style={{ width: `${task.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className={cn('text-xs font-medium px-2.5 py-1 rounded-lg border', statusConfig[task.status as keyof typeof statusConfig].badge)}>
                        {task.status.replace('-', ' ')}
                      </span>
                      <span className={cn('text-xs font-medium', task.priority === 'high' ? 'text-rose-500' : task.priority === 'medium' ? 'text-amber-500' : 'text-emerald-500')}>
                        {task.priority} priority
                      </span>
                    </div>
                    <div className="mt-3 pt-3 border-t flex items-center gap-2 text-xs text-muted-foreground">
                      <BookOpen className="w-3.5 h-3.5" />
                      Assigned by {task.teacher}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
