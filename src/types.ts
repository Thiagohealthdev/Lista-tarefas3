export type Priority = 'Alta' | 'Média' | 'Baixa';
export type Category = 'Trabalho' | 'Pessoal' | 'Estudos' | 'Outros';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate: string | null;
  comments?: string;
  createdAt: string;
}
