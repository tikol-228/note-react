import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SideBar from '../components/SideBar';
import type { SidebarViewId } from '../components/SideBar';
import TodoList from '../components/TodoList';
import Settings from './Settings';
import Productivity from '../components/Productivity';
import styles from './MainLayout.module.css';
import { useStorage } from '../hooks/useStorage';

const MainLayout = () => {
  const navigate = useNavigate();
  const [selectedViewId, setSelectedViewId] = useState<SidebarViewId | null>('all');
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const { todos, folders, updateTodos, addFolder, deleteFolder } = useStorage();

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/');
    }
  }, [navigate]);

  const handleSelectView = (viewId: SidebarViewId) => {
    setSelectedViewId(viewId);
    setSelectedFolderId(null);
  };

  const handleSelectFolder = (folderId: string) => {
    setSelectedFolderId(folderId);
    setSelectedViewId(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const activeTodos = todos.filter(t => !t.completed);
  const completedToday = todos.filter(t => t.completed && t.createdAt.split('T')[0] === new Date().toISOString().split('T')[0]).length;
  
  const completionRate = todos.length > 0 
    ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) 
    : 0;

  return (
    <motion.div 
      className={styles.layout}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <SideBar 
        views={[
          { id: 'all', label: 'Все задачи', count: todos.length },
          { id: 'today', label: 'Сегодня', count: todos.filter(t => t.createdAt.split('T')[0] === new Date().toISOString().split('T')[0]).length },
          { id: 'important', label: 'Важные', count: todos.filter(t => t.important).length },
          { id: 'completed', label: 'Завершенные', count: todos.filter(t => t.completed).length },
          { id: 'productivity', label: 'Статистика', count: completionRate }
        ]} 
        folders={folders}
        selectedViewId={selectedViewId} 
        selectedFolderId={selectedFolderId} 
        openTasksCount={activeTodos.length} 
        completionRate={completionRate} 
        tipText={completedToday > 0 ? `Отлично! Вы уже выполнили ${completedToday} задач сегодня.` : "Самое время начать выполнять задачи!"} 
        onSelectView={handleSelectView}
        onSelectFolder={handleSelectFolder}
        onAddFolder={addFolder}
        onDeleteFolder={deleteFolder}
        onLogout={handleLogout}
      />
      <main className={styles.content}>
        {selectedViewId === 'settings' ? (
          <Settings />
        ) : selectedViewId === 'productivity' ? (
          <Productivity todos={todos} />
        ) : (
          <TodoList 
            viewId={selectedViewId as any} 
            folderId={selectedFolderId}
            folders={folders}
            todos={todos}
            onUpdateTodos={updateTodos}
          />
        )}
      </main>
    </motion.div>
  );
};




export default MainLayout;
