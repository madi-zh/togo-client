import React, { useState, useEffect, useCallback } from 'react';
import { Task, FilterType, SortType, Priority } from './types';
import { getStoredTasks, saveTasks } from './services/storageService';

import { AddTodo } from './components/AddTodo';
import { TodoList } from './components/TodoList';
import { CheckCircle2 } from 'lucide-react';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [sort, setSort] = useState<SortType>('DATE_NEWEST');

  // Initial load
  useEffect(() => {
    const loaded = getStoredTasks();
    setTasks(loaded);
  }, []);

  // Persistence effect
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority: Priority.MEDIUM,
      createdAt: Date.now(),
      subtasks: []
    };

    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleSubtask = useCallback((taskId: string, subtaskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          subtasks: t.subtasks.map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          )
        };
      }
      return t;
    }));
  }, []);

  // Calculate stats
  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">

        {/* Header Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <CheckCircle2 className="w-8 h-8 text-blue-600" />
              SmartTask
            </h1>
            <p className="text-gray-500 mt-1">Organize your day efficiently.</p>
          </div>

          {/* Stats Widget */}
          <div className="bg-white px-5 py-3 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Progress</p>
              <p className="text-lg font-bold text-gray-900">{completionPercentage}%</p>
            </div>
            <div className="w-12 h-12 relative flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path className="text-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                <path className="text-blue-600 transition-all duration-1000 ease-out" strokeDasharray={`${completionPercentage}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <AddTodo onAdd={addTask} />

        <TodoList
          tasks={tasks}
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onToggleSubtask={toggleSubtask}
        />

        {/* Footer Info */}
        <div className="mt-12 text-center border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-400">
            Tasks are saved locally in your browser.
          </p>
        </div>

      </div>
    </div>
  );
};

export default App;