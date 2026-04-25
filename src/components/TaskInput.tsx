import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Priority, Category } from '../types';
import { cn } from '../utils/cn';

interface TaskInputProps {
  onAdd: (task: { title: string; priority: Priority; category: Category; dueDate: string | null; comments?: string }) => void;
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('Média');
  const [category, setCategory] = useState<Category>('Trabalho');
  const [dueDate, setDueDate] = useState('');
  const [comments, setComments] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      priority,
      category,
      dueDate: dueDate || null,
      comments: comments.trim() || undefined,
    });

    setTitle('');
    setDueDate('');
    setComments('');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-5 rounded-2xl mb-8 flex flex-col gap-4">
      <input
        type="text"
        placeholder="O que precisa ser feito?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-transparent border-b border-white/10 px-2 py-3 text-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-primary transition-colors font-heading"
      />
      
      <textarea
        placeholder="Adicionar comentários (opcional)..."
        value={comments}
        onChange={(e) => setComments(e.target.value)}
        className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-2 text-sm text-gray-300 placeholder:text-gray-500 focus:outline-none focus:border-primary transition-colors resize-none h-20"
      />
      
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center w-full sm:w-auto">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="bg-panel border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-primary appearance-none custom-select"
          >
            <option value="Trabalho">Trabalho</option>
            <option value="Pessoal">Pessoal</option>
            <option value="Estudos">Estudos</option>
            <option value="Outros">Outros</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="bg-panel border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-primary appearance-none custom-select"
          >
            <option value="Alta">Alta Prioridade</option>
            <option value="Média">Média Prioridade</option>
            <option value="Baixa">Baixa Prioridade</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="bg-panel border border-white/10 rounded-lg px-3 py-1.5 text-sm text-gray-300 focus:outline-none focus:border-primary [color-scheme:dark]"
          />
        </div>

        <button
          type="submit"
          disabled={!title.trim()}
          className={cn(
            'flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 w-full sm:w-auto justify-center',
            title.trim()
              ? 'bg-primary hover:bg-primaryHover text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transform hover:-translate-y-0.5'
              : 'bg-white/5 text-gray-500 cursor-not-allowed'
          )}
        >
          <Plus className="w-5 h-5" />
          Adicionar
        </button>
      </div>
    </form>
  );
}
