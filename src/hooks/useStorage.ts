import { useState, useEffect } from 'react';
import { storage, type Todo, type Folder } from '../utils/storage';

export const useStorage = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);

  useEffect(() => {
    setTodos(storage.getTodos());
    setFolders(storage.getFolders());
  }, []);

  const updateTodos = (newTodos: Todo[]) => {
    setTodos(newTodos);
    storage.saveTodos(newTodos);
  };

  const addFolder = (name: string) => {
    const newFolder: Folder = {
      id: Date.now().toString(),
      label: name,
      icon: 'default',
      accent: '#' + Math.floor(Math.random() * 16777215).toString(16),
    };
    const updatedFolders = [...folders, newFolder];
    setFolders(updatedFolders);
    storage.saveFolders(updatedFolders);
  };

  const deleteFolder = (id: string) => {
    const updatedFolders = folders.filter(f => f.id !== id);
    setFolders(updatedFolders);
    storage.saveFolders(updatedFolders);
    
    const updatedTodos = todos.map(t => t.folderId === id ? { ...t, folderId: null } : t);
    updateTodos(updatedTodos);
  };

  return {
    todos,
    folders,
    updateTodos,
    addFolder,
    deleteFolder
  };
};
