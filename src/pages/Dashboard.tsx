import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Bus,
  GraduationCap,
  BookOpen,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  MapPin,
  Bell,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  attendanceData,
  examResults,
  homeworkTasks,
  upcomingEvents,
  announcements,
  currentStudent,
  busInfo,
} from '@/data/mockData';
import { cn } from '@/lib/utils';


const statusCards = [
  {
    label: 'Attendance',
    icon: CalendarDays,
    path: '/attendance',
    value: `${attendanceData.overall}%`,
    sub: `${attendanceData.presentThisMonth} days this month`,
    trend: 'up',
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
    trend: 'down',
    color: 'from-amber-500 to-orange-600',
    bgLight: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  {
    label: 'Exam Results',
    icon: GraduationCap,
    path: '/exams',
    value: `${examResults.overallAverage}%`,
    sub: `Rank #${examResults.rank} of ${examResults.totalStudents}`,
    trend: 'up',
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
    trend: 'neutral',
    color: 'from-sky-500 to-blue-600',
    bgLight: 'bg-sky-50 dark:bg-sky-900/20',
    iconColor: 'text-sky-600 dark:text-sky-400',
  },
  {
    label: 'Announcements',
    icon: Bell,
    path: '#',
    value: `${announcements.filter((a) => !a.read).length} New`,
    sub: `${announcements.length} total`,
    trend: 'neutral',
    color: 'from-emerald-500 to-teal-600',
    bgLight: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
];

const TrendIcon = ({ trend }: { trend: string }) => {
  if (trend === 'up') return <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />;
  if (trend === 'down') return <ArrowDownRight className="w-3.5 h-3.5 text-rose-500" />;
  return <Minus className="w-3.5 h-3.5 text-slate-400" />;
};

export function Dashboard() {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  return (
    <div className="space-y-4 sm:space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] bg-gradient-to-br from-teal-700 via-emerald-700 to-teal-900 p-4 sm:p-8 text-white shadow-2xl shadow-teal-900/20"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/[0.03] rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/[0.02] rounded-full translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl" />

        <div className="relative flex items-center gap-3 sm:gap-5">
          <div className="relative shrink-0">
            <img
              src={currentStudent.photoUrl}
              alt={currentStudent.name}
              className="w-14 h-14 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl object-cover ring-2 sm:ring-4 ring-white/20 shadow-xl"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-emerald-400 rounded-full border-2 border-teal-800 flex items-center justify-center">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-teal-900" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
              <span className="text-xs sm:text-sm font-medium text-teal-100">{greeting}</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-bold leading-tight truncate">{currentStudent.name}</h1>
            <p className="text-teal-100 text-xs sm:text-sm mt-0.5 truncate">
              {currentStudent.grade} · {currentStudent.class} · {currentStudent.house} House
            </p>
          </div>
        </div>

        <div className="relative mt-3 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
          <Link
            to="/attendance"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all text-xs sm:text-sm font-medium border border-white/10"
          >
            <CalendarDays className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="hidden sm:inline">View </span>Attendance
          </Link>
          <Link
            to="/homework"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all text-xs sm:text-sm font-medium border border-white/10"
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="hidden sm:inline">Check </span>Homework
          </Link>
          <Link
            to="/bus"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all text-xs sm:text-sm font-medium border border-white/10"
          >
            <Bus className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Bus Status
          </Link>
        </div>
      </motion.div>

      {/* Quick Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {statusCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i }}
            whileHover={{ y: -3 }}
          >
            <Link to={card.path}>
              <Card className="h-full group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
                <CardContent className="p-3 sm:p-5">
                  <div className="flex items-start justify-between mb-2 sm:mb-4">
                    <div className={cn('w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center', card.bgLight)}>
                      <card.icon className={cn('w-4 h-4 sm:w-5 sm:h-5', card.iconColor)} />
                    </div>
                    <TrendIcon trend={card.trend} />
                  </div>
                  <h3 className="font-semibold text-xs text-muted-foreground">{card.label}</h3>
                  <p className="text-lg sm:text-2xl font-bold mt-0.5 sm:mt-1">{card.value}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1 leading-tight">{card.sub}</p>
                  <div className="mt-3 flex items-center text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity text-teal-600 dark:text-teal-400">
                    View Details <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
        {/* Academic Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div>
                  <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-teal-500" />
                    Academic Performance Trend
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 hidden sm:block">Average score progression over the last 5 terms</p>
                </div>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200">
                  +{examResults.growth} growth
                </Badge>
              </div>
              <div className="space-y-2 sm:space-y-4">
                {examResults.history.map((term, i) => (
                  <div key={term.term} className="flex items-center gap-4">
                    <div className="w-12 sm:w-16 text-xs sm:text-sm text-muted-foreground font-medium">{term.term}</div>
                    <div className="flex-1 h-2.5 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${term.average}%` }}
                        transition={{ duration: 0.8, delay: 0.1 * i }}
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500"
                      />
                    </div>
                    <div className="w-10 sm:w-12 text-xs sm:text-sm font-semibold text-right">{term.average}%</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardContent className="p-4 sm:p-6">
              <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2 mb-3 sm:mb-5">
                <MapPin className="w-5 h-5 text-teal-500" />
                Upcoming Events
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {upcomingEvents.slice(0, 4).map((event) => (
                  <div key={event.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-accent/30 transition-colors group">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shrink-0 shadow-lg shadow-teal-500/20">
                      <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.date} · {event.time}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardContent className="p-4 sm:p-6">
              <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2 mb-3 sm:mb-5">
                <Sparkles className="w-5 h-5 text-amber-500" />
                School Announcements
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {announcements.slice(0, 4).map((a) => (
                  <div key={a.id} className="p-3 sm:p-4 rounded-2xl border border-border/50 hover:bg-accent/20 transition-colors">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        variant="secondary"
                        className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-100"
                      >
                        {a.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{a.date}</span>
                      {!a.read && <span className="w-2 h-2 bg-teal-500 rounded-full" />}
                    </div>
                    <p className="font-medium text-sm">{a.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{a.content}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
      </motion.div>
    </div>
  );
}

