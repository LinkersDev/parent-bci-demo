import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: LucideIcon;
  iconColor: string;
  gradient: string;
  delay?: number;
}

export function StatCard({ title, value, suffix = '', prefix = '', icon: Icon, iconColor, gradient, delay = 0 }: StatCardProps) {
  const count = useAnimatedCounter(value, 1500);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-lg backdrop-blur-sm transition-shadow hover:shadow-xl"
    >
      <div className={cn('absolute inset-0 opacity-10', gradient)} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">
            {prefix}{count}{suffix}
          </p>
        </div>
        <div className={cn('rounded-xl p-3 shadow-lg', iconColor)}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}
