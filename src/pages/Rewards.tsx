import { motion } from 'framer-motion';
import {
  Trophy,
  Star,
  Medal,
  TrendingUp,
  Zap,
  Award,
  BookOpen,
  Heart,
  Palette,
  FlaskConical,
  Lock,
  MessageCircle,
  Smile,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { rewardsData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const achievementIcons: Record<string, typeof Star> = {
  star: Star,
  calculator: Medal,
  heart: Heart,
  palette: Palette,
  flask: FlaskConical,
  book: BookOpen,
  trophy: Trophy,
  award: Award,
};

const categoryColors: Record<string, string> = {
  academic: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-200',
  social: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200',
  creative: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200',
  attendance: 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-200',
  leadership: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200',
};

export function Rewards() {
  const { selectedStudent } = useStudent();
  const nextUnlock = rewardsData.achievements.find((a) => !a.unlocked);
  const progressToNext = nextUnlock
    ? Math.round((rewardsData.totalPoints / (rewardsData.totalPoints + 200)) * 100)
    : 100;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Behavior & Rewards</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Student growth, achievements, and positive behavior tracking</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] bg-gradient-to-br from-teal-500 via-emerald-500 to-teal-700 p-4 sm:p-8 text-white shadow-2xl shadow-teal-500/20"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.05] rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-emerald-200" />
              <span className="text-sm font-medium text-emerald-100">{rewardsData.house} House · Rank #{rewardsData.houseRank}</span>
            </div>
            <p className="text-3xl sm:text-5xl font-bold">{rewardsData.totalPoints}</p>
            <p className="text-emerald-100 mt-1">Total Points</p>
          </div>
          <div className="flex gap-4 sm:gap-6">
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold">{rewardsData.weeklyPoints}</p>
              <p className="text-xs text-emerald-100">This Week</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold">{rewardsData.monthlyPoints}</p>
              <p className="text-xs text-emerald-100">This Month</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold">{rewardsData.weeklyBehaviorScore}</p>
              <p className="text-xs text-emerald-100">Weekly Score</p>
            </div>
          </div>
        </div>
        {nextUnlock && (
          <div className="mt-6">
            <div className="flex justify-between text-sm text-emerald-100 mb-2">
              <span>Progress to "{nextUnlock.title}"</span>
              <span>{progressToNext}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressToNext}%` }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-white"
              />
            </div>
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
          <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Award className="w-5 h-5 text-teal-500" />
                Achievement Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {rewardsData.achievements.map((achievement, i) => {
                  const Icon = achievementIcons[achievement.icon] || Star;
                  return (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.05 * i }}
                      className={cn(
                        'flex items-center gap-4 p-4 rounded-2xl border transition-all',
                        achievement.unlocked
                          ? 'bg-gradient-to-br from-teal-50/80 to-emerald-50/80 dark:from-teal-900/20 dark:to-emerald-900/20 border-teal-200/50 dark:border-teal-800/50'
                          : 'bg-muted/30 border-transparent opacity-50'
                      )}
                    >
                      <div className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center shrink-0',
                        achievement.unlocked
                          ? 'bg-gradient-to-br from-teal-500 to-emerald-500 text-white shadow-lg'
                          : 'bg-muted text-muted-foreground'
                      )}>
                        {achievement.unlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className={cn('font-medium', !achievement.unlocked && 'text-muted-foreground')}>{achievement.title}</p>
                          {achievement.unlocked && (
                            <Badge className={cn(categoryColors[achievement.category] || 'bg-slate-100', 'text-[10px]')}>
                              {achievement.category}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{achievement.description}</p>
                        {achievement.unlocked && (
                          <p className="text-xs text-teal-600 dark:text-teal-400 mt-1">Unlocked {achievement.unlockedAt}</p>
                        )}
                      </div>
                      {achievement.unlocked && (
                        <motion.div
                          initial={{ rotate: -20, scale: 0 }}
                          animate={{ rotate: 0, scale: 1 }}
                          transition={{ type: 'spring', delay: 0.3 + 0.1 * i }}
                        >
                          <Zap className="w-5 h-5 text-teal-500 fill-teal-500" />
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="w-5 h-5 text-teal-500" />
                Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {rewardsData.leaderboard.map((student, i) => (
                <motion.div
                  key={student.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-2xl',
                    student.name === selectedStudent.name ? 'bg-teal-50 dark:bg-teal-900/20 ring-1 ring-teal-200 dark:ring-teal-800' : 'hover:bg-accent/30 transition-colors'
                  )}
                >
                  <div className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    i === 0 ? 'bg-amber-400 text-white' : i === 1 ? 'bg-slate-300 text-slate-700' : i === 2 ? 'bg-amber-700 text-white' : 'bg-muted text-muted-foreground'
                  )}>
                    {student.rank}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-xs font-bold">
                    {student.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.house}</p>
                  </div>
                  <span className="text-sm font-bold">{student.points}</span>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Smile className="w-5 h-5 text-emerald-500" />
                Positive Behavior Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {rewardsData.recentBehaviors.map((behavior, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i }}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-accent/20 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                        <Star className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm truncate">{behavior.behavior}</p>
                        <p className="text-xs text-muted-foreground">{behavior.teacher}</p>
                      </div>
                    </div>
                    <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 shrink-0">+{behavior.points} pts</Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MessageCircle className="w-5 h-5 text-teal-500" />
                Teacher Praise
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {rewardsData.teacherPraise.map((praise, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="p-4 rounded-2xl bg-gradient-to-br from-teal-50/50 to-emerald-50/50 dark:from-teal-900/10 dark:to-emerald-900/10 border border-teal-100/50 dark:border-teal-800/30"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center text-white text-[10px] font-bold">
                        {praise.teacher.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium">{praise.teacher}</span>
                      <span className="text-xs text-muted-foreground">{praise.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground italic">"{praise.message}"</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
