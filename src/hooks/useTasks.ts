import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Task } from '../types';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tasks from Supabase on mount
  useEffect(() => {
    const fetchTasks = async () => {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('createdAt', { ascending: false });

      if (error) {
        console.error('Erro ao buscar tarefas do Supabase:', error);
      } else if (data) {
        setTasks(data as Task[]);
      }
      setIsLoaded(true);
    };

    fetchTasks();
  }, []);

  const addTask = async (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const tempId = `temp-${Date.now()}`;
    const newTaskLocal: Task = {
      ...task,
      completed: false,
      id: tempId,
      createdAt: new Date().toISOString(),
    };

    // Optimistic UI update
    setTasks((prev) => [newTaskLocal, ...prev]);

    // Insert payload without id and createdAt so Supabase generates them
    const payload = {
      title: task.title,
      priority: task.priority,
      category: task.category,
      dueDate: task.dueDate,
      comments: task.comments,
      completed: false,
    };

    const { data, error } = await supabase.from('tasks').insert([payload]).select().single();
    
    if (error) {
      console.error('Erro ao adicionar tarefa no Supabase:', error);
      // Revert local change if error
      setTasks((prev) => prev.filter(t => t.id !== tempId));
    } else if (data) {
      // Replace the temporary task with the one from the database (real ID and createdAt)
      setTasks((prev) => prev.map(t => t.id === tempId ? (data as Task) : t));
    }
  };

  const toggleTask = async (id: string) => {
    const taskToToggle = tasks.find((t) => t.id === id);
    if (!taskToToggle) return;

    const newCompletedStatus = !taskToToggle.completed;

    // Optimistic UI update
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: newCompletedStatus } : task
      )
    );

    const { error } = await supabase
      .from('tasks')
      .update({ completed: newCompletedStatus })
      .eq('id', id);

    if (error) {
      console.error('Erro ao atualizar status da tarefa no Supabase:', error);
    }
  };

  const deleteTask = async (id: string) => {
    // Optimistic UI update
    setTasks((prev) => prev.filter((task) => task.id !== id));

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Erro ao deletar tarefa no Supabase:', error);
    }
  };

  const updateTask = async (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    // Optimistic UI update
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );

    const { error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id);

    if (error) {
      console.error('Erro ao atualizar tarefa no Supabase:', error);
    }
  };

  return { tasks, isLoaded, addTask, toggleTask, deleteTask, updateTask };
}
