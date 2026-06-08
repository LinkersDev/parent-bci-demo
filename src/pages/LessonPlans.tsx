import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, ChevronRight, ArrowLeft, Target, Activity,
  BookMarked, Calculator, FlaskConical, Monitor, ScrollText, Moon,
  Calendar, ClipboardCheck, Layers, Lock, Hash,
  type LucideIcon,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { lessonPlanDetails } from '@/data/mockData';
import { cn } from '@/lib/utils';

type SubjectCfg = {
  color: string;
  bg: string;
  border: string;
  iconBg: string;
  badge: string;
  gradient: string;
};

const subjectConfig: Record<string, SubjectCfg> = {
  Science: {
    color: 'text-emerald-700 dark:text-emerald-300',
    bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100/40 dark:from-emerald-900/30 dark:to-emerald-900/10',
    border: 'border-emerald-200 dark:border-emerald-800',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    gradient: 'from-emerald-500 to-teal-600',
  },
  Mathematics: {
    color: 'text-teal-700 dark:text-teal-300',
    bg: 'bg-gradient-to-br from-teal-50 to-teal-100/40 dark:from-teal-900/30 dark:to-teal-900/10',
    border: 'border-teal-200 dark:border-teal-800',
    iconBg: 'bg-teal-100 dark:bg-teal-900/50',
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200',
    gradient: 'from-teal-500 to-emerald-600',
  },
  English: {
    color: 'text-amber-700 dark:text-amber-300',
    bg: 'bg-gradient-to-br from-amber-50 to-amber-100/40 dark:from-amber-900/30 dark:to-amber-900/10',
    border: 'border-amber-200 dark:border-amber-800',
    iconBg: 'bg-amber-100 dark:bg-amber-900/50',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
    gradient: 'from-amber-500 to-orange-600',
  },
  Arabic: {
    color: 'text-sky-700 dark:text-sky-300',
    bg: 'bg-gradient-to-br from-sky-50 to-sky-100/40 dark:from-sky-900/30 dark:to-sky-900/10',
    border: 'border-sky-200 dark:border-sky-800',
    iconBg: 'bg-sky-100 dark:bg-sky-900/50',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200',
    gradient: 'from-sky-500 to-blue-600',
  },
  ICT: {
    color: 'text-violet-700 dark:text-violet-300',
    bg: 'bg-gradient-to-br from-violet-50 to-violet-100/40 dark:from-violet-900/30 dark:to-violet-900/10',
    border: 'border-violet-200 dark:border-violet-800',
    iconBg: 'bg-violet-100 dark:bg-violet-900/50',
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200',
    gradient: 'from-violet-500 to-purple-600',
  },
  'Islamic Studies': {
    color: 'text-green-700 dark:text-green-300',
    bg: 'bg-gradient-to-br from-green-50 to-green-100/40 dark:from-green-900/30 dark:to-green-900/10',
    border: 'border-green-200 dark:border-green-800',
    iconBg: 'bg-green-100 dark:bg-green-900/50',
    badge: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200',
    gradient: 'from-green-500 to-emerald-600',
  },
};

const subjectIcons: Record<string, LucideIcon> = {
  Mathematics: Calculator,
  Science: FlaskConical,
  English: BookMarked,
  Arabic: ScrollText,
  ICT: Monitor,
  'Islamic Studies': Moon,
};

const defaultCfg: SubjectCfg = {
  color: 'text-slate-700 dark:text-slate-300',
  bg: 'bg-slate-50 dark:bg-slate-900/20',
  border: 'border-slate-200 dark:border-slate-700',
  iconBg: 'bg-slate-100 dark:bg-slate-800',
  badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  gradient: 'from-slate-500 to-slate-600',
};

const SUBJECTS = ['Science', 'Mathematics', 'English', 'Arabic', 'ICT', 'Islamic Studies'];

const WEEKS = [
  { label: 'Week 1', active: true },
  { label: 'Week 2', active: false },
  { label: 'Week 3', active: false },
];

function SectionBlock({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="text-muted-foreground">{icon}</div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h4>
      </div>
      {children}
    </div>
  );
}

export function LessonPlans() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedWeek, setSelectedWeek] = useState('Week 1');

  const cfg = selectedSubject ? (subjectConfig[selectedSubject] ?? defaultCfg) : defaultCfg;
  const SubjectIcon = selectedSubject ? (subjectIcons[selectedSubject] ?? BookOpen) : BookOpen;

  const plan = selectedSubject
    ? (lessonPlanDetails.find((p) => p.subject === selectedSubject && p.week === selectedWeek) ?? null)
    : null;

  const handleSelectSubject = (subject: string) => {
    setSelectedSubject(subject);
    setSelectedWeek('Week 1');
  };

  const handleBack = () => {
    setSelectedSubject(null);
    setSelectedWeek('Week 1');
  };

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
              onClick={handleBack}
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Subjects
            </button>
            <span className="text-muted-foreground">/</span>
            <div className="flex items-center gap-2">
              <SubjectIcon className={cn('w-5 h-5', cfg.color)} />
              <h1 className={cn('text-xl sm:text-2xl font-bold', cfg.color)}>{selectedSubject}</h1>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="main-header"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Lesson Plans</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Browse weekly lesson plans by subject</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">

        {/* ── Subject Grid ── */}
        {!selectedSubject && (
          <motion.div
            key="subject-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
          >
            {SUBJECTS.map((subject, i) => {
              const planData = lessonPlanDetails.find((p) => p.subject === subject && p.week === 'Week 1');
              const sCfg = subjectConfig[subject] ?? defaultCfg;
              const Icon = subjectIcons[subject] ?? BookOpen;
              return (
                <motion.div
                  key={subject}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <Card
                    className={cn('cursor-pointer hover:shadow-xl transition-all duration-300 group border', sCfg.border)}
                    onClick={() => handleSelectSubject(subject)}
                  >
                    <CardContent className={cn('p-5 rounded-xl', sCfg.bg)}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', sCfg.iconBg)}>
                            <Icon className={cn('w-5 h-5', sCfg.color)} />
                          </div>
                          <h2 className={cn('text-base font-bold leading-tight', sCfg.color)}>{subject}</h2>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                      </div>
                      <div className="flex flex-wrap gap-2 mb-2.5">
                        <Badge className={cn('text-xs border-0', sCfg.badge)}>Week 1 Available</Badge>
                        {planData && (
                          <Badge variant="outline" className="text-xs text-muted-foreground">
                            {planData.topics.length} topics
                          </Badge>
                        )}
                      </div>
                      {planData && (
                        <p className="text-xs text-muted-foreground">
                          {planData.homework.length} homework task{planData.homework.length !== 1 ? 's' : ''}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* ── Subject Detail View ── */}
        {selectedSubject && (
          <motion.div
            key="detail-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4 sm:space-y-5"
          >

            {/* Summary Stat Cards */}
            {plan && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card className="border-0 shadow-sm shadow-slate-200/50 dark:shadow-black/20">
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1.5">Subject</p>
                    <div className="flex items-center gap-1.5">
                      <SubjectIcon className={cn('w-4 h-4 shrink-0', cfg.color)} />
                      <p className={cn('text-sm font-bold leading-tight truncate', cfg.color)}>{selectedSubject}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm shadow-slate-200/50 dark:shadow-black/20">
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">Week</p>
                    <p className="text-sm font-bold">{selectedWeek}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{plan.dateRange}</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm shadow-slate-200/50 dark:shadow-black/20">
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">Topics</p>
                    <p className="text-2xl font-bold">{plan.topics.length}</p>
                    <p className="text-xs text-muted-foreground">covered this week</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm shadow-slate-200/50 dark:shadow-black/20">
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">Homework</p>
                    <p className="text-2xl font-bold">{plan.homework.length}</p>
                    <p className="text-xs text-muted-foreground">task{plan.homework.length !== 1 ? 's' : ''} assigned</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Week Selector */}
            <div className="flex gap-2 flex-wrap">
              {WEEKS.map((w) => (
                <button
                  key={w.label}
                  disabled={!w.active}
                  onClick={() => w.active && setSelectedWeek(w.label)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-all border',
                    w.active && selectedWeek === w.label
                      ? cn('text-white border-transparent shadow-md bg-gradient-to-r', cfg.gradient)
                      : w.active
                        ? 'bg-background border-border text-foreground hover:bg-accent'
                        : 'bg-muted/40 border-border text-muted-foreground cursor-not-allowed',
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    {!w.active && <Lock className="w-3 h-3" />}
                    {w.label}
                    {!w.active && <span className="text-xs opacity-70">(Coming Soon)</span>}
                  </span>
                </button>
              ))}
            </div>

            {/* Lesson Plan Detail Card */}
            {plan && (
              <motion.div
                key={`${selectedSubject}-${selectedWeek}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20 overflow-hidden">

                  {/* Gradient header strip */}
                  <div className={cn('p-5 sm:p-6 bg-gradient-to-r text-white', cfg.gradient)}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                          <SubjectIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h2 className="font-bold text-lg sm:text-xl leading-tight">{plan.subject}</h2>
                          <div className="flex items-center gap-1.5 mt-0.5 text-white/80 text-sm">
                            <Calendar className="w-3.5 h-3.5 shrink-0" />
                            <span>{plan.dateRange}</span>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-white/20 text-white border-white/30 shrink-0">{plan.week}</Badge>
                    </div>
                  </div>

                  <CardContent className="p-5 sm:p-6 space-y-6">

                    {/* Topics Covered */}
                    <SectionBlock icon={<Layers className="w-4 h-4" />} title="Topics Covered">
                      <div className="flex flex-wrap gap-2">
                        {plan.topics.map((t, idx) => (
                          <span key={idx} className={cn('text-xs px-3 py-1.5 rounded-lg font-semibold', cfg.badge)}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </SectionBlock>

                    <div className="border-t dark:border-slate-800" />

                    {/* Learning Objectives */}
                    <SectionBlock icon={<Target className="w-4 h-4" />} title="Learning Objectives">
                      <ul className="space-y-2">
                        {plan.learningObjectives.map((obj, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm">
                            <span className={cn('w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white text-[10px] font-bold bg-gradient-to-br', cfg.gradient)}>
                              {idx + 1}
                            </span>
                            <span className="text-muted-foreground leading-relaxed">{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </SectionBlock>

                    <div className="border-t dark:border-slate-800" />

                    {/* Class Activities */}
                    <SectionBlock icon={<Activity className="w-4 h-4" />} title="Class Activities">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {plan.classActivities.map((act, idx) => (
                          <div key={idx} className={cn('flex items-center gap-2.5 p-3 rounded-xl text-sm', cfg.bg)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full shrink-0 bg-gradient-to-br', cfg.gradient)} />
                            <span className="text-foreground/80">{act}</span>
                          </div>
                        ))}
                      </div>
                    </SectionBlock>

                    <div className="border-t dark:border-slate-800" />

                    {/* Key Vocabulary */}
                    <SectionBlock icon={<Hash className="w-4 h-4" />} title="Key Vocabulary">
                      <div className="flex flex-wrap gap-2">
                        {plan.keyVocabulary.map((word, idx) => (
                          <span key={idx} className="text-xs px-2.5 py-1.5 rounded-lg bg-accent/60 dark:bg-accent/30 text-muted-foreground font-medium border border-border/50">
                            {word}
                          </span>
                        ))}
                      </div>
                    </SectionBlock>

                    <div className="border-t dark:border-slate-800" />

                    {/* Homework */}
                    <SectionBlock icon={<ClipboardCheck className="w-4 h-4" />} title="Homework">
                      <ul className="space-y-2.5">
                        {plan.homework.map((task, idx) => (
                          <li key={idx} className={cn('flex items-start gap-3 p-3 rounded-xl', cfg.bg)}>
                            <span className={cn('w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white bg-gradient-to-br mt-0.5', cfg.gradient)}>
                              {idx + 1}
                            </span>
                            <span className="text-sm leading-relaxed">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </SectionBlock>

                  </CardContent>
                </Card>
              </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
