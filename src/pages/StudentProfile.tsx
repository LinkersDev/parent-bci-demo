import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  GraduationCap,
  BookOpen,
  Users,
  ChevronRight,
  Bus,
  Bell,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStudent, type Student } from '@/hooks/useStudent';
import { students, busInfo, announcements, getStudentData } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function StudentProfile() {
  const navigate = useNavigate();
  const { selectedStudent, setSelectedStudent } = useStudent();
  const { attendance: attendanceData, examResults, homework: homeworkTasks } = getStudentData(selectedStudent.id);

  const assessmentTypes = examResults.assessmentTypes;
  const latestAssessmentId = assessmentTypes[assessmentTypes.length - 1]?.id;
  const latestOverallStats = latestAssessmentId ? examResults.overallStats[latestAssessmentId as keyof typeof examResults.overallStats] : undefined;
  const examAverageDisplay = latestOverallStats?.average ?? 0;
  const examRankDisplay = latestOverallStats?.rank ?? 0;
  const examTotalStudentsDisplay = latestOverallStats?.totalStudents ?? 0;

  const statusCards = [
    {
      label: 'Attendance',
      icon: CalendarDays,
      path: '/attendance',
      value: `${attendanceData.overall}%`,
      sub: `${attendanceData.presentThisMonth} days this month`,
      color: 'from-teal-500 to-emerald-600',
      bgLight: 'bg-teal-50 dark:bg-teal-900/20',
      iconColor: 'text-teal-600 dark:text-teal-400',
    },
    {
      label: 'Homework',
      icon: BookOpen,
      path: '/homework',
      value: `${homeworkTasks.filter((h) => h.status === 'pending' || h.status === 'overdue').length}`,
      sub: `${homeworkTasks.filter((h) => h.status === 'overdue').length} overdue`,
      color: 'from-amber-500 to-orange-600',
      bgLight: 'bg-amber-50 dark:bg-amber-900/20',
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: 'Exam Average',
      icon: GraduationCap,
      path: '/exams',
      value: `${examAverageDisplay}%`,
      sub: `Rank #${examRankDisplay} of ${examTotalStudentsDisplay}`,
      color: 'from-violet-500 to-purple-600',
      bgLight: 'bg-violet-50 dark:bg-violet-900/20',
      iconColor: 'text-violet-600 dark:text-violet-400',
    },
    {
      label: 'Bus Status',
      icon: Bus,
      path: '/bus',
      value: 'On Route',
      sub: busInfo.statusLabel,
      color: 'from-sky-500 to-blue-600',
      bgLight: 'bg-sky-50 dark:bg-sky-900/20',
      iconColor: 'text-sky-600 dark:text-sky-400',
    },
    {
      label: 'Announcements',
      icon: Bell,
      path: '/',
      value: `${announcements.filter((a) => !a.read).length} New`,
      sub: `${announcements.length} total`,
      color: 'from-emerald-500 to-teal-600',
      bgLight: 'bg-emerald-50 dark:bg-emerald-900/20',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
  ];

  const otherStudents = students.filter((s) => s.id !== selectedStudent.id);

  const handleSwitch = (student: Student) => {
    setSelectedStudent(student);
    sessionStorage.setItem('skip_splash', '1');
    window.location.replace('/');
  };

  return (
    <div className="space-y-4 sm:space-y-8">
      {/* Quick Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {statusCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i }}
            whileHover={{ y: -3 }}
          >
            <button
              onClick={() => navigate(card.path)}
              className="w-full text-left"
            >
              <Card className="h-full group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
                <CardContent className="p-3 sm:p-5">
                  <div className="flex items-start justify-between mb-2 sm:mb-4">
                    <div className={cn('w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center', card.bgLight)}>
                      <card.icon className={cn('w-4 h-4 sm:w-5 sm:h-5', card.iconColor)} />
                    </div>
                  </div>
                  <h3 className="font-semibold text-xs text-muted-foreground">{card.label}</h3>
                  <p className="text-lg sm:text-2xl font-bold mt-0.5 sm:mt-1">{card.value}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1 leading-tight">{card.sub}</p>
                  <div className="mt-3 flex items-center text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity text-teal-600 dark:text-teal-400">
                    View Details <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Switch Student Section */}
      {otherStudents.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg flex items-center gap-2 mb-5">
                <Users className="w-5 h-5 text-teal-500" />
                Switch Student
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {otherStudents.map((student) => (
                  <button
                    key={student.id}
                    onClick={() => handleSwitch(student)}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-border/50 hover:bg-accent/30 hover:border-teal-500/30 transition-all text-left group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-teal-500/20 shrink-0">
                      {student.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.grade} · {student.class} · {student.house} House</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-[10px] bg-teal-50 text-teal-700 border-teal-200">
                          {student.attendancePercent}% Attendance
                        </Badge>
                        <Badge variant="outline" className="text-[10px] bg-rose-50 text-rose-700 border-rose-200">
                          Score: {student.behaviorScore}
                        </Badge>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
