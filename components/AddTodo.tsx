import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from './Button';

interface AddTodoProps {
  onAdd: (title: string) => Promise<void>;
}

export const AddTodo: React.FC<AddTodoProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      await onAdd(title);
      setTitle('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <div className="flex gap-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          disabled={isSubmitting}
          className="flex-1 pl-4 pr-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none text-gray-800 placeholder-gray-400 disabled:bg-gray-50 disabled:text-gray-500"
        />
        
        <Button 
          type="submit" 
          disabled={!title.trim() || isSubmitting} 
          isLoading={isSubmitting}
        >
          <Plus className="w-4 h-4 mr-1" />
          Add
        </Button>
      </div>
    </form>
  );
};