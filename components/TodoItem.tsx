import React from 'react';
import { Trash2, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { Task, Priority } from '../types';

interface TodoItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ 
  task, 
  onToggle, 
  onDelete, 
  onToggleSubtask
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const priorityColors = {
    [Priority.HIGH]: 'bg-red-100 text-red-800 border-red-200',
    [Priority.MEDIUM]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    [Priority.LOW]: 'bg-green-100 text-green-800 border-green-200',
  };

  const completedSubtasks = task.subtasks.filter(st => st.completed).length;
  const totalSubtasks = task.subtasks.length;
  const progress = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  return (
    <div className={`group bg-white border rounded-xl transition-all duration-200 hover:shadow-md ${task.completed ? 'border-gray-100 bg-gray-50' : 'border-gray-200'}`}>
      <div className="p-4 flex items-start gap-3">
        {/* Main Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            task.completed 
              ? 'bg-blue-500 border-blue-500' 
              : 'border-gray-300 hover:border-blue-400'
          }`}
        >
          {task.completed && <Check className="w-3.5 h-3.5 text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className={`text-base font-medium truncate ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
              {task.title}
            </h3>
            <span className={`px-2 py-0.5 text-xs rounded-full border ${priorityColors[task.priority]}`}>
              {task.priority}
            </span>
          </div>
          
          {/* Metadata & Actions Line */}
          <div className="mt-1.5 flex items-center gap-3">
             {/* Progress Bar if subtasks exist */}
            {totalSubtasks > 0 && (
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 transition-all duration-500" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500">{completedSubtasks}/{totalSubtasks}</span>
              </div>
            )}

            <div className="flex-1"></div>

            {totalSubtasks > 0 && (
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs flex items-center text-gray-500 hover:text-gray-700 font-medium"
              >
                {isExpanded ? <ChevronUp className="w-3 h-3 mr-1"/> : <ChevronDown className="w-3 h-3 mr-1"/>}
                {isExpanded ? 'Hide Steps' : 'Show Steps'}
              </button>
            )}
            
            <button 
              onClick={() => onDelete(task.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
              title="Delete Task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtasks Section */}
      {isExpanded && totalSubtasks > 0 && (
        <div className="border-t border-gray-100 bg-gray-50/50 px-4 py-3 space-y-2 rounded-b-xl">
          {task.subtasks.map((subtask) => (
            <div key={subtask.id} className="flex items-center gap-3 pl-2 animate-fadeIn">
              <div className="w-px h-4 bg-gray-300"></div>
              <button
                onClick={() => onToggleSubtask(task.id, subtask.id)}
                className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                  subtask.completed ? 'bg-blue-500 border-blue-500' : 'border-gray-300 bg-white'
                }`}
              >
                {subtask.completed && <Check className="w-2.5 h-2.5 text-white" />}
              </button>
              <span className={`text-sm ${subtask.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                {subtask.title}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};