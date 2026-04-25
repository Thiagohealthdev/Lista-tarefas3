import { CheckSquare, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { TabType } from '../App';
import { cn } from '../utils/cn';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <nav className="border-b border-white/10 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-neonPink flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">To-Do</span>
            </div>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
              <button
                onClick={() => setActiveTab('tarefas')}
                className={cn(
                  'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors',
                  activeTab === 'tarefas' ? 'border-primary text-white' : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                )}
              >
                Tarefas
              </button>
              <button
                onClick={() => setActiveTab('analises')}
                className={cn(
                  'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors',
                  activeTab === 'analises' ? 'border-primary text-white' : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                )}
              >
                Análises
              </button>
              <button
                onClick={() => setActiveTab('calendario')}
                className={cn(
                  'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors',
                  activeTab === 'calendario' ? 'border-primary text-white' : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                )}
              >
                Calendário
              </button>
            </div>
          </div>
          <div className="flex items-center">
            <button 
              onClick={() => supabase.auth.signOut()}
              className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
