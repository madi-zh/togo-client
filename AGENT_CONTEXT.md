# SmartTask - Agent Context

This document provides context for the AI agent working on the SmartTask project.

## Project Overview
SmartTask is a React-based Todo application that uses Google's Gemini AI to analyze tasks. When a user adds a task, the AI automatically assigns a priority level and breaks the task down into actionable subtasks.

## Technology Stack
- **Framework**: React 19 (via Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (inferred from class names)
- **Icons**: Lucide React
- **AI Integration**: Google Gemini API (`@google/genai`)
- **Persistence**: Local Storage

## Project Structure
- `App.tsx`: Main application component. Handles state (tasks, filter, sort) and orchestrates AI analysis.
- `types.ts`: TypeScript definitions for data models.
- `services/`:
  - `storageService.ts`: Handles saving/loading tasks to `localStorage`.
  - `geminiService.ts`: Interacts with Gemini API to analyze task titles.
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
2. `App.tsx` calls `analyzeTaskWithGemini(title)`.
3. Gemini returns priority and suggested subtasks.
4. New `Task` object is created and added to state.
5. `useEffect` saves updated state to `localStorage`.

## Setup & Configuration
- **Environment Variables**: Requires `GEMINI_API_KEY` in `.env.local`.
- **Commands**:
  - `npm install`: Install dependencies.
  - `npm run dev`: Start development server.

## Current State
- The application is functional with basic CRUD, filtering, sorting, and AI integration.
- UI is styled with Tailwind CSS.
