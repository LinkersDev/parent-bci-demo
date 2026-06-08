import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Clock, MapPin, User, BookOpen, HeartHandshake, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const severityConfig = {
  information: { color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300',         label: 'Note'     },
  minor:       { color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300', label: 'Minor'    },
  moderate:    { color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',   label: 'Moderate' },
  urgent:      { color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',       label: 'Urgent'   },
};

const tabs = [
  {
    key: 'caused',
    label: 'Behaviour Notes',
    shortLabel: 'Behaviour',
    icon: BookOpen,
    activeClass: 'bg-violet-500 text-white',
    inactiveClass: 'text-muted-foreground hover:text-foreground',
    emptyMsg: 'No behaviour notes for this period. Keep up the great work!',
  },
  {
    key: 'victim',
    label: 'Wellbeing & Safety',
    shortLabel: 'Wellbeing',
    icon: HeartHandshake,
    activeClass: 'bg-teal-500 text-white',
    inactiveClass: 'text-muted-foreground hover:text-foreground',
    emptyMsg: 'No wellbeing or safety notes for this period.',
  },
];

export function Incidents() {
  const { selectedStudent } = useStudent();
  const { incidents } = getStudentData(selectedStudent.id);
  const [activeTab, setActiveTab] = useState<'caused' | 'victim'>('caused');

  const causedIncidents = incidents.filter((i) => i.role === 'caused');
  const victimIncidents = incidents.filter((i) => i.role === 'victim');
  const visibleIncidents = activeTab === 'caused' ? causedIncidents : victimIncidents;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">School Updates</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          We keep you informed so you're always part of your child's school journey.
        </p>
      </div>

      <div className="flex gap-1.5 p-1 bg-muted/40 dark:bg-muted/20 rounded-2xl">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = tab.key === 'caused' ? causedIncidents.length : victimIncidents.length;
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'caused' | 'victim')}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive ? tab.activeClass + ' shadow-md' : tab.inactiveClass
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span className={cn('text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center', isActive ? 'bg-white/25' : 'bg-muted text-muted-foreground')}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="space-y-3"
        >
          {visibleIncidents.length === 0 ? (
            <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
              <CardContent className="p-10 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                </div>
                <p className="text-sm text-muted-foreground">{tabs.find((t) => t.key === activeTab)?.emptyMsg}</p>
              </CardContent>
            </Card>
          ) : (
            visibleIncidents.map((incident, i) => {
              const severity = severityConfig[incident.severity as keyof typeof severityConfig];
              return (
                <motion.div
                  key={incident.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
                    <CardContent className="p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5', severity.color)}>
                          <Info className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-sm">{incident.type}</h3>
                            <Badge className={cn(severity.color, 'text-[11px] border-0')}>{severity.label}</Badge>
                          </div>

                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{incident.description}</p>

                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1 border-t border-border/50">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {incident.date}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {incident.location}</span>
                            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {incident.teacherPresent}</span>
                          </div>

                          <div className="flex items-start gap-2 pt-1 p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/10">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              <span className="font-medium text-emerald-700 dark:text-emerald-400">Handled by school: </span>{incident.action}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
