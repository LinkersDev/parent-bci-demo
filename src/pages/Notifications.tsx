import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, BookOpen, Megaphone, CheckCheck } from 'lucide-react';
import { notifications } from '@/data/mockData';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'unread' | 'homework' | 'announcement';

const filterTabs: { key: Filter; label: string }[] = [
  { key: 'all',          label: 'All' },
  { key: 'unread',       label: 'Unread' },
  { key: 'homework',     label: 'Homework' },
  { key: 'announcement', label: 'Announcements' },
];

const typeConfig = {
  homework: {
    icon: BookOpen,
    iconColor: 'text-amber-500',
    iconBg:    'bg-amber-100 dark:bg-amber-900/40',
    badge:     'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    label:     'Homework',
  },
  announcement: {
    icon: Megaphone,
    iconColor: 'text-teal-500',
    iconBg:    'bg-teal-100 dark:bg-teal-900/40',
    badge:     'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
    label:     'Announcement',
  },
};

const defaultType = typeConfig.homework;

export function Notifications() {
  const [filter, setFilter] = useState<Filter>('all');
  const [readIds, setReadIds] = useState<Set<number>>(
    new Set(notifications.filter((n) => n.read).map((n) => n.id))
  );

  const markAllRead = () => setReadIds(new Set(notifications.map((n) => n.id)));

  const unreadCount = notifications.filter((n) => !readIds.has(n.id)).length;

  const filtered = notifications.filter((n) => {
    if (filter === 'unread') return !readIds.has(n.id);
    if (filter === 'all') return true;
    return n.type === filter;
  });

  return (
    <div className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight flex items-center gap-2">
            Notifications
            {unreadCount > 0 && (
              <span className="text-sm font-semibold bg-rose-500 text-white px-2 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {unreadCount > 0 ? `${unreadCount} unread message${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-1.5 text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
          >
            <CheckCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Mark all read</span>
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {filterTabs.map((tab) => {
          const count =
            tab.key === 'unread' ? unreadCount :
            tab.key === 'all'    ? notifications.length :
            notifications.filter((n) => n.type === tab.key).length;
          return (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                filter === tab.key
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted'
              )}
            >
              {tab.label}
              <span className={cn('text-[11px] font-bold', filter === tab.key ? 'text-teal-100' : 'text-muted-foreground')}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* List */}
      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Bell className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="font-medium">No notifications here</p>
            <p className="text-sm text-muted-foreground mt-1">Try a different filter</p>
          </motion.div>
        ) : (
          <motion.div key="list" className="space-y-2">
            {filtered.map((n, i) => {
              const isRead = readIds.has(n.id);
              const tCfg = typeConfig[n.type as keyof typeof typeConfig] ?? defaultType;
              const Icon = tCfg.icon;
              return (
                <motion.div
                  key={n.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: 0.04 * i }}
                  onClick={() => setReadIds((prev) => new Set([...prev, n.id]))}
                  className={cn(
                    'flex items-start gap-3 sm:gap-4 p-4 rounded-2xl border cursor-pointer transition-all',
                    isRead
                      ? 'bg-card border-border'
                      : 'bg-teal-50/60 dark:bg-teal-900/10 border-teal-200/60 dark:border-teal-800/40'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5', tCfg.iconBg)}>
                    <Icon className={cn('w-5 h-5', tCfg.iconColor)} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={cn('text-sm leading-snug', isRead ? 'font-normal' : 'font-semibold')}>
                        {n.title}
                      </p>
                      {!isRead && <span className="w-2 h-2 bg-teal-500 rounded-full mt-1.5 shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{n.message}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <p className="text-[10px] text-muted-foreground">{n.time}</p>
                      <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', tCfg.badge)}>
                        {tCfg.label}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
