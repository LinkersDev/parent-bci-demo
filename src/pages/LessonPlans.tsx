import { motion } from 'framer-motion';
import { BookOpen, Target, CheckCircle2, Clock, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const subjectIcons: Record<string, typeof BookOpen> = {
  Mathematics: Target,
  English: BookOpen,
  Science: BookOpen,
  'Social Studies': BookOpen,
  ICT: BookOpen,
  Arabic: BookOpen,
};

const subjectColors: Record<string, string> = {
  Mathematics: 'from-teal-500 to-emerald-600',
  English: 'from-amber-500 to-orange-600',
  Science: 'from-emerald-500 to-teal-600',
  'Social Studies': 'from-rose-500 to-pink-600',
  ICT: 'from-violet-500 to-purple-600',
  Arabic: 'from-sky-500 to-blue-600',
};

export function LessonPlans() {
  const { selectedStudent } = useStudent();
  const { lessonPlans } = getStudentData(selectedStudent.id);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Approved Lesson Plans</h1>
        <p className="text-sm text-muted-foreground mt-0.5">What {selectedStudent.name} is currently learning in each subject</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {lessonPlans.map((plan, i) => {
          const Icon = subjectIcons[plan.subject] || BookOpen;
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
            >
              <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={cn('w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-lg shrink-0', subjectColors[plan.subject] || 'from-slate-500 to-slate-600')}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-lg">{plan.subject}</h3>
                        <Badge variant="outline" className="text-[10px]">{plan.week}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{plan.teacher}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-accent/30">
                      <p className="text-sm font-medium flex items-center gap-2 mb-1">
                        <Target className="w-4 h-4 text-teal-500" /> Learning Objective
                      </p>
                      <p className="text-sm text-muted-foreground">{plan.weeklyObjective}</p>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Completion</span>
                        <span className="font-semibold">{plan.completion}%</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${plan.completion}%` }}
                          transition={{ duration: 1, delay: 0.3 + 0.1 * i }}
                          className={cn('h-full rounded-full bg-gradient-to-r', subjectColors[plan.subject] || 'from-slate-500 to-slate-600')}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {plan.topics.map((topic, j) => (
                        <span key={j} className="text-xs px-2.5 py-1 rounded-lg bg-accent/50 text-muted-foreground">
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" /> {plan.teacher}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {plan.week}
                      </span>
                      <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {plan.status}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
