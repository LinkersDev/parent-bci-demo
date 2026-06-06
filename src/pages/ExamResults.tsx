import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Download } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { CircularProgress } from '@/components/shared/CircularProgress';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const gradeColor: Record<string, string> = {
  'A+': 'text-emerald-600 dark:text-emerald-400',
  'A':  'text-emerald-600 dark:text-emerald-400',
  'A-': 'text-emerald-500 dark:text-emerald-400',
  'B+': 'text-blue-500',
  'B':  'text-blue-400',
  'B-': 'text-blue-300',
  'C':  'text-amber-500',
};

export function ExamResults() {
  const { selectedStudent } = useStudent();
  const { examResults } = getStudentData(selectedStudent.id);
  const { subjects, assessmentTypes, overallStats } = examResults;
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedAssessment, setSelectedAssessment] = useState(assessmentTypes[0]?.id ?? '');

  useEffect(() => {
    setSelectedSubject('');
    setSelectedAssessment(assessmentTypes[0]?.id ?? '');
  }, [selectedStudent.id]);

  const subjectData = useMemo(
    () => (selectedSubject ? subjects.find((s) => s.name === selectedSubject) : undefined),
    [selectedSubject, subjects],
  );

  const selectedAssessmentData = subjectData?.assessments.find((a) => a.type === selectedAssessment);
  const overall = selectedSubject
    ? (overallStats[selectedAssessmentData?.type as keyof typeof overallStats] ?? overallStats[assessmentTypes[0]?.id as keyof typeof overallStats])
    : null;
  const rankValue = overall?.rank ?? 0;
  const totalStudents = overall?.totalStudents ?? 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Exam Results</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{examResults.term} · {selectedStudent.grade}</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white text-sm font-medium shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all hover:scale-[1.02] self-start sm:self-auto">
          <Download className="w-4 h-4" /> Download Report Card
        </button>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
          <CardContent className="p-4 sm:p-6 space-y-5">

            {/* Dropdowns */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="uppercase text-[11px] font-semibold tracking-wider text-muted-foreground">Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 transition-all"
                >
                  <option value="">Select subject</option>
                  {subjects.map((subject) => (
                    <option key={subject.name} value={subject.name}>{subject.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="uppercase text-[11px] font-semibold tracking-wider text-muted-foreground">Assessment</label>
                <select
                  value={selectedAssessment}
                  onChange={(e) => setSelectedAssessment(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 transition-all"
                >
                  {assessmentTypes.map((at) => (
                    <option key={at.id} value={at.id}>{at.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/10 border border-teal-100 dark:border-teal-800/30">
                <CircularProgress value={selectedAssessmentData?.score ?? 0} suffix="%" label="Average" color="text-teal-500" />
                <p className="text-xs text-muted-foreground mt-2 font-medium">
                  {selectedAssessmentData?.score ?? 0} / {selectedAssessmentData?.maxScore ?? 100}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/10 border border-amber-100 dark:border-amber-800/30">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg mb-2">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold">{rankValue}</p>
                <p className="text-xs text-muted-foreground text-center">of {totalStudents} students</p>
              </div>
            </div>

            {/* Assessment breakdown table */}
            {subjectData && (
              <div className="rounded-xl border border-border overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50 border-b border-border">
                      <th className="text-left px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Assessment</th>
                      <th className="text-center px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Score</th>
                      <th className="text-center px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Grade</th>
                      <th className="text-center px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Class Avg</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectData.assessments.map((a, i) => {
                      const meta = assessmentTypes.find((t) => t.id === a.type);
                      const isActive = a.type === selectedAssessment;
                      return (
                        <tr
                          key={a.type}
                          onClick={() => setSelectedAssessment(a.type)}
                          className={cn(
                            'cursor-pointer transition-colors border-b border-border last:border-0',
                            isActive
                              ? 'bg-teal-100 dark:bg-teal-700/40 border-l-4 border-l-teal-500'
                              : i % 2 === 0 ? 'bg-background hover:bg-accent/40' : 'bg-muted/20 hover:bg-accent/40',
                          )}
                        >
                          <td className={cn('px-3 py-2.5 font-medium', isActive && 'text-teal-600 dark:text-teal-400')}>
                            {meta?.label}
                          </td>
                          <td className="px-3 py-2.5 text-center font-semibold">{a.score} / {a.maxScore}</td>
                          <td className={cn('px-3 py-2.5 text-center font-bold', gradeColor[a.grade] ?? 'text-foreground')}>{a.grade}</td>
                          <td className="px-3 py-2.5 text-center text-muted-foreground">{a.classAvg}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
