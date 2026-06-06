import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function Timetables() {
  const { selectedStudent } = useStudent();
  const { timetable } = getStudentData(selectedStudent.id);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const currentDayData = timetable.find((d) => d.day === selectedDay);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Timetables</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Weekly class schedule for {selectedStudent.name}</p>
      </div>

      {/* Day Selector - Mobile */}
      <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => {
            const idx = days.indexOf(selectedDay);
            if (idx > 0) setSelectedDay(days[idx - 1]);
          }}
          className="p-2 rounded-lg hover:bg-accent shrink-0"
          disabled={selectedDay === 'Monday'}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium transition-all shrink-0',
              selectedDay === day
                ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg'
                : 'bg-card border hover:bg-accent'
            )}
          >
            {day.slice(0, 3)}
          </button>
        ))}
        <button
          onClick={() => {
            const idx = days.indexOf(selectedDay);
            if (idx < days.length - 1) setSelectedDay(days[idx + 1]);
          }}
          className="p-2 rounded-lg hover:bg-accent shrink-0"
          disabled={selectedDay === 'Friday'}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop Grid */}
      <div className="hidden lg:grid grid-cols-5 gap-4">
        {timetable.map((day, dayIdx) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * dayIdx }}
          >
            <Card className="h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{day.day}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                {day.slots.map((slot, slotIdx) => (
                  <div
                    key={slotIdx}
                    className={cn(
                      'p-3 rounded-xl text-sm transition-all hover:scale-[1.02] cursor-default',
                      slot.subject === 'Break' || slot.subject === 'Lunch'
                        ? 'bg-muted/50 text-muted-foreground'
                        : slot.color
                    )}
                  >
                    <p className="font-medium">{slot.subject}</p>
                    {slot.teacher && (
                      <div className="flex items-center gap-1 mt-1 text-xs opacity-80">
                        <User className="w-3 h-3" /> {slot.teacher}
                      </div>
                    )}
                    {slot.room && slot.subject !== 'Break' && slot.subject !== 'Lunch' && (
                      <div className="flex items-center gap-1 mt-0.5 text-xs opacity-80">
                        <MapPin className="w-3 h-3" /> {slot.room}
                      </div>
                    )}
                    <p className="text-[10px] mt-1 opacity-70">{slot.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Mobile Day View */}
      <div className="lg:hidden">
        {currentDayData && (
          <motion.div
            key={selectedDay}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>{selectedDay}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentDayData.slots.map((slot, slotIdx) => (
                  <motion.div
                    key={slotIdx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * slotIdx }}
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-xl',
                      slot.subject === 'Break' || slot.subject === 'Lunch'
                        ? 'bg-muted/50'
                        : 'bg-card border hover:shadow-md transition-all'
                    )}
                  >
                    <div className="text-xs text-muted-foreground w-24 shrink-0">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {slot.time}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{slot.subject}</p>
                      {slot.teacher && (
                        <p className="text-xs text-muted-foreground">{slot.teacher} · {slot.room}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
