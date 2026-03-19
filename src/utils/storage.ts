export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  important: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
  folderId: string | null;
  createdAt: string;
}

export interface Folder {
  id: string;
  label: string;
  icon: string;
  accent: string;
}

export interface Settings {
  notifications: boolean;
  darkMode: boolean;
  language: string;
  accentColor: string;
  isEmailVerified?: boolean;
}

const STORAGE_KEYS = {
  TODOS: 'note-tasks-todos',
  FOLDERS: 'note-tasks-folders',
  SETTINGS: 'note-tasks-settings',
};

export const storage = {
  getTodos: (): Todo[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TODOS);
    if (!data) return [];
    try {
      const todos = JSON.parse(data);
      // Migration: add missing fields to old todos
      return todos.map((todo: any) => ({
        ...todo,
        priority: todo.priority || 'medium',
        dueDate: todo.dueDate || null,
      }));
    } catch (e) {
      return [];
    }
  },
  saveTodos: (todos: Todo[]) => {
    localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
  },

  getFolders: (): Folder[] => {
    const data = localStorage.getItem(STORAGE_KEYS.FOLDERS);
    return data ? JSON.parse(data) : [
      { id: 'personal', label: 'Личное', icon: 'personal', accent: '#a855f7' },
      { id: 'work', label: 'Работа', icon: 'work', accent: '#3b82f6' },
    ];
  },
  saveFolders: (folders: Folder[]) => {
    localStorage.setItem(STORAGE_KEYS.FOLDERS, JSON.stringify(folders));
  },

  getSettings: (): Settings => {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : {
      notifications: true,
      darkMode: true,
      language: 'Russian',
      accentColor: '#a855f7',
      isEmailVerified: false,
    };
  },
  saveSettings: (settings: Settings) => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },
};
