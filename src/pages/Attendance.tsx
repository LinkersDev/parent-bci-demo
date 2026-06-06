import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CircularProgress } from '@/components/shared/CircularProgress';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const statusIcon = {
  present: CheckCircle2,
  absent: XCircle,
  late: Clock,
};

const statusColor = {
  present: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20',
  absent: 'text-rose-500 bg-rose-50 dark:bg-rose-900/20',
  late: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20',
};

const statusLabel = {
  present: 'Present',
  absent: 'Absent',
  late: 'Late',
};

export function Attendance() {
  const { selectedStudent } = useStudent();
  const { attendance: attendanceData } = getStudentData(selectedStudent.id);
  const monthTotal = attendanceData.presentThisMonth + attendanceData.absentThisMonth + attendanceData.lateThisMonth;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Attendance Center</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Track {selectedStudent.name}'s attendance, punctuality, and school days</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="flex flex-col items-center justify-center p-4 sm:p-6 border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CircularProgress value={attendanceData.overall} label="Overall" />
          </Card>
        </motion.div>

        {[
          { label: 'Present This Month', value: attendanceData.presentThisMonth, icon: CheckCircle2, color: 'text-emerald-500', sub: `out of ${monthTotal} school days` },
          { label: 'Absent This Month', value: attendanceData.absentThisMonth, icon: XCircle, color: 'text-rose-500', sub: 'sick leave recorded' },
          { label: 'Late Arrivals', value: attendanceData.lateThisMonth, icon: Clock, color: 'text-amber-500', sub: 'traffic related' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * (i + 1) }}>
            <Card className="p-3 sm:p-6 border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20 h-full">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                <div className={cn('w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center', stat.color.replace('text-', 'bg-').replace('500', '100 dark:bg-').replace('dark:bg-', '900/20'))}>
                  <stat.icon className={cn('w-4 h-4 sm:w-6 sm:h-6', stat.color)} />
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 hidden sm:block">{stat.sub}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
          <CardHeader>
            <CardTitle className="text-lg">This Month — Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {attendanceData.recent.map((record, i) => {
                const Icon = statusIcon[record.status as keyof typeof statusIcon];
                return (
                  <motion.div
                    key={record.date}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center gap-3 p-3 sm:p-4 rounded-2xl hover:bg-accent/20 transition-colors"
                  >
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', statusColor[record.status as keyof typeof statusColor])}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{new Date(record.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                      {record.note && <p className="text-sm text-muted-foreground">{record.note}</p>}
                    </div>
                    <span className={cn('text-sm font-medium px-3 py-1 rounded-full', statusColor[record.status as keyof typeof statusColor])}>
                      {statusLabel[record.status as keyof typeof statusLabel]}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
