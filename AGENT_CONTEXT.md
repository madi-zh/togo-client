# SmartTask - Agent Context

This document provides context for the AI agent working on the SmartTask project.

## Project Overview
SmartTask is a React-based Todo application. When a user adds a task, it is added to the list with a default priority.

## Technology Stack
- **Framework**: React 19 (via Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (inferred from class names)
- **Icons**: Lucide React

- **Persistence**: Local Storage

## Project Structure
- `App.tsx`: Main application component. Handles state (tasks, filter, sort).
- `types.ts`: TypeScript definitions for data models.
- `services/`:
  - `storageService.ts`: Handles saving/loading tasks to `localStorage`.

- `components/`:
  - `AddTodo.tsx`: Input component for new tasks.
  - `TodoList.tsx`: Displays the list of tasks.

## Data Models

### Task
```typescript
interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority; // 'Low' | 'Medium' | 'High'
  createdAt: number;
  subtasks: SubTask[];
}
```

### SubTask
```typescript
interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}
```

## Key Workflows

### Adding a Task
1. User enters title in `AddTodo`.
2. New `Task` object is created and added to state with default priority.
3. `useEffect` saves updated state to `localStorage`.

## Setup & Configuration

- **Commands**:
  - `npm install`: Install dependencies.
  - `npm run dev`: Start development server.

## Current State
- The application is functional with basic CRUD, filtering, and sorting.
- UI is styled with Tailwind CSS.
