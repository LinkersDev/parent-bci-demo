import { motion } from 'framer-motion';
import { GraduationCap, Award, ArrowUpRight, ArrowDownRight, Minus, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CircularProgress } from '@/components/shared/CircularProgress';
import { examResults } from '@/data/mockData';

const gradeColors: Record<string, string> = {
  'A+': '#10b981',
  'A': '#10b981',
  'A-': '#34d399',
  'B+': '#3b82f6',
  'B': '#60a5fa',
  'B-': '#93c5fd',
  'C': '#f59e0b',
};

const ImprovementIcon = ({ current, previous }: { current: number; previous: number }) => {
  if (current > previous) return <ArrowUpRight className="w-4 h-4 text-emerald-500" />;
  if (current < previous) return <ArrowDownRight className="w-4 h-4 text-rose-500" />;
  return <Minus className="w-4 h-4 text-slate-400" />;
};

export function ExamResults() {
  const averageValue = examResults.overallAverage;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Exam Results</h1>
          <p className="text-muted-foreground mt-1">{examResults.term} performance overview and academic growth</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white text-sm font-medium shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all hover:scale-[1.02]">
          <Download className="w-4 h-4" /> Download Report Card
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="flex flex-col items-center justify-center p-4 sm:p-6 border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CircularProgress value={averageValue} suffix="%" label="Overall Average" color="text-teal-500" />
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-4 sm:p-6 flex flex-col items-center justify-center border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20 h-full">
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg mb-2 sm:mb-3">
              <Award className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl font-bold">{examResults.rank}</p>
            <p className="text-sm text-muted-foreground">of {examResults.totalStudents} students</p>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {examResults.subjects.map((subject, i) => (
          <motion.div
            key={subject.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * i }}
          >
            <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{subject.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{subject.teacher}</p>
                  </div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
                    style={{ backgroundColor: gradeColors[subject.grade] || '#64748b' }}
                  >
                    {subject.grade}
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Score</span>
                      <span className="font-medium">{subject.score}/{subject.maxScore}</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(subject.score / subject.maxScore) * 100}%` }}
                        transition={{ duration: 1, delay: 0.3 + 0.1 * i }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: gradeColors[subject.grade] || '#64748b' }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Class Average: {subject.classAvg}%</span>
                    <span className={subject.score > subject.classAvg ? 'text-emerald-500 font-medium' : 'text-amber-500 font-medium'}>
                      {subject.score > subject.classAvg ? '+' : ''}{subject.score - subject.classAvg}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-accent/30">
                    <ImprovementIcon current={subject.score} previous={subject.prevScore} />
                    <span className="text-xs">
                      {subject.score > subject.prevScore ? `+${subject.score - subject.prevScore}` : subject.score < subject.prevScore ? subject.score - subject.prevScore : '0'} points from last term
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-teal-50/50 dark:bg-teal-900/10">
                    <p className="text-xs text-muted-foreground italic">"{subject.teacherRemark}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <GraduationCap className="w-5 h-5 text-teal-500" />
              Score Comparison (Student vs Class Average)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {examResults.subjects.map((subject, i) => (
                <div key={subject.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-accent/20 transition-colors">
                  <div className="w-28 text-sm font-medium truncate">{subject.name}</div>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 h-2.5 rounded-full bg-secondary overflow-hidden relative">
                      <div
                        className="h-full rounded-full absolute left-0 top-0 opacity-60"
                        style={{ width: `${subject.classAvg}%`, backgroundColor: '#94a3b8' }}
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${subject.score}%` }}
                        transition={{ duration: 0.8, delay: 0.05 * i }}
                        className="h-full rounded-full relative z-10"
                        style={{ backgroundColor: gradeColors[subject.grade] || '#64748b' }}
                      />
                    </div>
                  </div>
                  <div className="w-20 text-xs text-right">
                    <span className="font-semibold" style={{ color: gradeColors[subject.grade] || '#64748b' }}>{subject.score}%</span>
                    <span className="text-muted-foreground ml-1">avg {subject.classAvg}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
