import { useState } from 'react';
import { Trash2, Calendar, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Task, Category } from '../types';
import { Checkbox } from './Checkbox';
import { Badge } from './Badge';
import { cn } from '../utils/cn';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

const categoryColors: Record<Category, 'primary' | 'neonPink' | 'neonGreen' | 'neonYellow'> = {
  'Trabalho': 'primary',
  'Pessoal': 'neonPink',
  'Estudos': 'neonGreen',
  'Outros': 'neonYellow',
};

export function TaskItem({ task, onToggle, onDelete, onUpdate }: TaskItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [tempComments, setTempComments] = useState(task.comments || '');
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  const handleCommentsBlur = () => {
    if (tempComments !== (task.comments || '')) {
      onUpdate(task.id, { comments: tempComments.trim() || undefined });
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className={cn(
        'p-4 rounded-2xl transition-all duration-300',
        'glass-panel hover:bg-panelHover',
        task.completed && 'opacity-60 grayscale-[30%]'
      )}
    >
      <div className="group flex items-start sm:items-center gap-4">
        <div className="pt-1 sm:pt-0 flex-shrink-0">
          <Checkbox checked={task.completed} onChange={() => onToggle(task.id)} />
        </div>

        <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
          <div className="flex flex-col gap-1.5 truncate">
            <span
              className={cn(
                'font-heading text-lg font-medium transition-all duration-300 truncate',
                task.completed ? 'text-gray-500 line-through' : 'text-gray-100'
              )}
            >
              {task.title}
            </span>
            
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <Badge variant={categoryColors[task.category]}>
                {task.category}
              </Badge>
              <Badge variant="outline" className="border-gray-600">
                <span className={cn('w-2 h-2 rounded-full inline-block mr-1.5', 
                  task.priority === 'Alta' ? 'bg-neonPink' : 
                  task.priority === 'Média' ? 'bg-neonYellow' : 'bg-neonGreen'
                )}></span>
                {task.priority}
              </Badge>
              
              {task.dueDate && (
                <div className={cn(
                  'flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-md ml-1',
                  isOverdue ? 'text-neonPink bg-neonPink/10' : 'text-gray-400 bg-white/5'
                )}>
                  <Calendar className="w-3.5 h-3.5" />
                  {format(parseISO(task.dueDate), "d 'de' MMM", { locale: ptBR })}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-auto">
            <button
              onClick={() => onDelete(task.id)}
              className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-neonPink hover:bg-neonPink/10 rounded-xl transition-all duration-300"
              aria-label="Deletar tarefa"
            >
              <Trash2 className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={cn(
                "p-2 rounded-xl transition-all duration-300",
                task.comments ? "text-primary bg-primary/10" : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
              )}
              aria-label="Ver comentários"
            >
              {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="w-full mt-4 pt-4 border-t border-white/5"
        >
          <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs font-medium uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            Comentários
          </div>
          <textarea
            value={tempComments}
            onChange={(e) => setTempComments(e.target.value)}
            onBlur={handleCommentsBlur}
            placeholder="Adicionar um comentário..."
            className="w-full bg-black/20 border border-white/5 rounded-xl px-3 py-2 text-sm text-gray-300 placeholder:text-gray-600 focus:outline-none focus:border-primary/50 transition-colors resize-none h-24"
          />
        </motion.div>
      )}
    </motion.div>
  );
}
