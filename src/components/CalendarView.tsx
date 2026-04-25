import { useState, useMemo } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { cn } from '../utils/cn';

export function CalendarView() {
  const { tasks } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  
  // Need to adjust start and end to fill the week grid properly
  const startDate = new Date(monthStart);
  startDate.setDate(startDate.getDate() - startDate.getDay()); // Start on Sunday
  
  const endDate = new Date(monthEnd);
  if (endDate.getDay() !== 6) {
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay())); // End on Saturday
  }

  const days = useMemo(() => eachDayOfInterval({ start: startDate, end: endDate }), [startDate, endDate]);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Calendário 🗓️</h1>
          <p className="text-gray-400">Visualize seus prazos mensais.</p>
        </div>
        
        <div className="flex items-center gap-4 glass-panel px-4 py-2 rounded-xl">
          <button onClick={prevMonth} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-300" />
          </button>
          <span className="font-heading font-medium text-lg w-32 text-center text-white capitalize">
            {format(currentDate, 'MMMM yyyy', { locale: ptBR })}
          </span>
          <button onClick={nextMonth} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden border border-white/10">
        <div className="grid grid-cols-7 border-b border-white/10 bg-black/20">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
            <div key={day} className="p-4 text-center text-sm font-medium text-gray-400">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 bg-panel">
          {days.map((day, idx) => {
            const dayTasks = tasks.filter(t => t.dueDate && isSameDay(new Date(t.dueDate), day));
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isToday = isSameDay(day, new Date());

            return (
              <div 
                key={day.toISOString()} 
                className={cn(
                  'min-h-[120px] p-2 border-b border-r border-white/5 relative transition-colors hover:bg-white/5',
                  !isCurrentMonth && 'bg-black/20 text-gray-600',
                  idx % 7 === 6 && 'border-r-0'
                )}
              >
                <div className="flex justify-between items-start">
                  <span className={cn(
                    'w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium',
                    isToday ? 'bg-primary text-white' : (isCurrentMonth ? 'text-gray-300' : 'text-gray-600')
                  )}>
                    {format(day, 'd')}
                  </span>
                </div>
                
                <div className="mt-2 space-y-1">
                  {dayTasks.map(task => (
                    <div 
                      key={task.id} 
                      className={cn(
                        'text-xs truncate px-2 py-1 rounded-md flex items-center gap-1.5 transition-opacity',
                        task.completed ? 'bg-white/5 text-gray-500 line-through opacity-60' : 'bg-primary/20 text-indigo-300 border border-primary/20'
                      )}
                      title={task.title}
                    >
                      {task.completed ? <CheckCircle2 className="w-3 h-3 flex-shrink-0" /> : <Circle className="w-3 h-3 flex-shrink-0" />}
                      <span className="truncate">{task.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
