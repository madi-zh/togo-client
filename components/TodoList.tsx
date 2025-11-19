import React from 'react';
import { TodoItem } from './TodoItem';
import { Task, FilterType, SortType } from '../types';
import { ClipboardList, ArrowUpDown } from 'lucide-react';

interface TodoListProps {
  tasks: Task[];
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  sort: SortType;
  setSort: (sort: SortType) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  tasks,
  filter,
  setFilter,
  sort,
  setSort,
  onToggle,
  onDelete,
  onToggleSubtask
}) => {
  
  // Filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'ACTIVE') return !task.completed;
    if (filter === 'COMPLETED') return task.completed;
    return true;
  });

  // Sort
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sort) {
      case 'DATE_NEWEST':
        return b.createdAt - a.createdAt;
      case 'DATE_OLDEST':
        return a.createdAt - b.createdAt;
      case 'ALPHA_AZ':
        return a.title.localeCompare(b.title);
      case 'ALPHA_ZA':
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  const tabs: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'ALL' },
    { label: 'Active', value: 'ACTIVE' },
    { label: 'Completed', value: 'COMPLETED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 pb-2 gap-4">
        {/* Filter Tabs */}
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors relative ${
                filter === tab.value 
                  ? 'text-blue-600 bg-blue-50/50' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab.label}
              {filter === tab.value && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortType)}
              className="pl-9 pr-4 py-1.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 text-gray-600 appearance-none cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <option value="DATE_NEWEST">Newest First</option>
              <option value="DATE_OLDEST">Oldest First</option>
              <option value="ALPHA_AZ">A-Z</option>
              <option value="ALPHA_ZA">Z-A</option>
            </select>
          </div>
          <div className="text-xs text-gray-400 px-2 border-l border-gray-200 ml-2">
            {filteredTasks.length} tasks
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {sortedTasks.length > 0 ? (
          sortedTasks.map(task => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onToggleSubtask={onToggleSubtask}
            />
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 mb-3">
              <ClipboardList className="w-6 h-6 text-gray-300" />
            </div>
            <p className="text-gray-500 font-medium">No tasks found</p>
            <p className="text-gray-400 text-sm mt-1">
              {filter === 'ALL' ? 'Add a task above to get started' : `No ${filter.toLowerCase()} tasks`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};