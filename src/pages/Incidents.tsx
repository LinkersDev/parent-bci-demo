import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, CheckCircle2, ShieldCheck, Stethoscope, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const severityConfig = {
  information: { color: 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-200', label: 'Information', border: 'border-sky-200 dark:border-sky-800', dot: 'bg-sky-500' },
  minor: { color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200', label: 'Minor', border: 'border-emerald-200 dark:border-emerald-800', dot: 'bg-emerald-500' },
  moderate: { color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200', label: 'Moderate', border: 'border-amber-200 dark:border-amber-800', dot: 'bg-amber-500' },
  urgent: { color: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200', label: 'Urgent', border: 'border-rose-200 dark:border-rose-800', dot: 'bg-rose-500' },
};

export function Incidents() {
  const { selectedStudent } = useStudent();
  const { incidents } = getStudentData(selectedStudent.id);
  const [acknowledgedIds, setAcknowledgedIds] = useState<number[]>(
    incidents.filter((i) => i.acknowledged).map((i) => i.id)
  );

  useEffect(() => {
    setAcknowledgedIds(incidents.filter((i) => i.acknowledged).map((i) => i.id));
  }, [selectedStudent.id]);

  const handleAcknowledge = (id: number) => {
    setAcknowledgedIds((prev: number[]) => [...prev, id]);
  };

  const pendingAck = incidents.filter((i) => !acknowledgedIds.includes(i.id)).length;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Incident Reports</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Accidents, incidents, and safety communication center</p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardContent className="p-3 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{incidents.length}</p>
                <p className="text-[10px] sm:text-sm text-muted-foreground">Total Incidents</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardContent className="p-3 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{pendingAck}</p>
                <p className="text-[10px] sm:text-sm text-muted-foreground">Pending Ack.</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardContent className="p-3 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{incidents.filter((i) => i.status === 'resolved').length}</p>
                <p className="text-[10px] sm:text-sm text-muted-foreground">Resolved</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="space-y-4">
        {incidents.map((incident, i) => {
          const isAcknowledged = acknowledgedIds.includes(incident.id);
          const severity = severityConfig[incident.severity as keyof typeof severityConfig];

          return (
            <motion.div
              key={incident.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Card className={cn('overflow-hidden transition-all border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20', !isAcknowledged && 'ring-1 ring-amber-500/20')}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', severity.color)}>
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">{incident.type}</h3>
                        <Badge className={cn(severity.color, 'border', severity.border)}>{severity.label}</Badge>
                        {!isAcknowledged && <span className={cn('w-2 h-2 rounded-full', severity.dot)} />}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {incident.date} at {incident.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" /> {incident.reportedBy}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{incident.description}</p>

                      {incident.nurseNotes && (
                        <div className="mt-3 p-3 rounded-xl bg-teal-50/50 dark:bg-teal-900/10">
                          <p className="text-sm font-medium flex items-center gap-2 mb-1">
                            <Stethoscope className="w-4 h-4 text-teal-500" /> Nurse Notes
                          </p>
                          <p className="text-sm text-muted-foreground">{incident.nurseNotes}</p>
                        </div>
                      )}

                      <div className="mt-3 p-3 rounded-xl bg-accent/30">
                        <p className="text-sm">
                          <span className="font-medium">Action taken:</span> {incident.action}
                        </p>
                        {incident.followUp && incident.followUp !== 'None' && incident.followUp !== 'None required' && (
                          <p className="text-sm mt-1">
                            <span className="font-medium">Follow-up:</span> {incident.followUp}
                          </p>
                        )}
                      </div>

                      {!isAcknowledged && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAcknowledge(incident.id)}
                          className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white text-sm font-medium shadow-lg shadow-teal-500/20"
                        >
                          <CheckCircle2 className="w-4 h-4" /> Acknowledge Report
                        </motion.button>
                      )}

                      {isAcknowledged && (
                        <div className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Acknowledged on {incident.acknowledgedAt}
                        </div>
                      )}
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
