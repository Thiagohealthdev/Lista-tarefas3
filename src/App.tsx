import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Auth } from './components/Auth';
import { Navbar } from './components/Navbar';
import { TaskDashboard } from './components/TaskDashboard';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { CalendarView } from './components/CalendarView';
import type { Session } from '@supabase/supabase-js';

export type TabType = 'tarefas' | 'analises' | 'calendario';

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('tarefas');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neonPink/10 rounded-full blur-[120px] pointer-events-none" />

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="relative z-10">
        {activeTab === 'tarefas' && <TaskDashboard />}
        {activeTab === 'analises' && <AnalyticsDashboard />}
        {activeTab === 'calendario' && <CalendarView />}
      </main>
    </div>
  );
}

export default App;
