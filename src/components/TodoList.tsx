import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  Star, 
  Search, 
  Edit2, 
  Check, 
  X, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import styles from './TodoList.module.css';
import DateModal from './DateModal';
import type { Todo, Folder } from '../utils/storage';
import { shortAdd, shortDelete } from '../utils/shortcuts';

interface TodoListProps {
  viewId: 'all' | 'today' | 'important' | 'completed' | null;
  folderId: string | null;
  folders: Folder[];
  todos: Todo[];
  onUpdateTodos: (todos: Todo[]) => void;
}

const TodoList = ({ viewId, folderId, folders, todos, onUpdateTodos }: TodoListProps) => {
  const [inputValue, setInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [showDateModal, setShowDateModal] = useState(false);
  const [selectedTodoForDate, setSelectedTodoForDate] = useState<Todo | null>(null);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const newTodo: Todo = { 
      id: Date.now().toString(), 
      text: inputValue, 
      completed: false, 
      important: viewId === 'important',
      priority: 'medium',
      dueDate: null,
      folderId: folderId,
      createdAt: new Date().toISOString()
    };
    onUpdateTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    onUpdateTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const setPriority = (id: string, priority: Todo['priority']) => {
    onUpdateTodos(todos.map(todo => 
      todo.id === id ? { ...todo, priority } : todo
    ));
  };

  const setDueDate = (id: string, date: string | null) => {
    onUpdateTodos(todos.map(todo => 
      todo.id === id ? { ...todo, dueDate: date } : todo
    ));
  };

  const toggleImportant = (id: string) => {
    onUpdateTodos(todos.map(todo => 
      todo.id === id ? { ...todo, important: !todo.important } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    onUpdateTodos(todos.filter(todo => todo.id !== id));
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id: string) => {
    if (!editText.trim()) return;
    onUpdateTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: editText } : todo
    ));
    setEditingId(null);
  };

  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (folderId) {
      return todo.folderId === folderId;
    }
    if (viewId === 'today') {
      const today = new Date().toISOString().split('T')[0];
      return todo.createdAt.split('T')[0] === today && !todo.completed;
    }
    if (viewId === 'important') return todo.important && !todo.completed;
    if (viewId === 'completed') return todo.completed;
    return true; // 'all'
  });

  const viewTitles: Record<string, string> = {
    all: 'Все задачи',
    today: 'Сегодня',
    important: 'Важные',
    completed: 'Завершенные'
  };

  const folder = folderId ? folders.find(f => f.id === folderId) : null;
  const title = folder ? folder.label : (viewTitles[viewId as string] || 'Задачи');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Игнорируем шорткаты, если фокус в инпуте (кроме случаев, когда мы хотим выйти из него)
      if (e.target instanceof HTMLInputElement && e.key !== 'Escape') {
        return;
      }

      if (shortAdd(e)) {
        e.preventDefault();
        const input = document.querySelector<HTMLInputElement>(`.${styles.input}`);
        if (input) {
          input.focus();
          input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      
      if (shortDelete(e)) {
        e.preventDefault();
        if (filteredTodos.length > 0) {
          // Удаляем первую задачу в списке (самую свежую)
          deleteTodo(filteredTodos[0].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [filteredTodos, deleteTodo]);

  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{filteredTodos.filter(t => !t.completed).length} задач осталось</p>
          </div>
          <div className={styles.searchContainer}>
            <Search size={18} className={styles.searchIcon} />
            <input 
              type="text" 
              className={styles.searchInput} 
              placeholder="Поиск..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <form onSubmit={addTodo} className={styles.addForm}>
          <input
            type="text"
            className={styles.input}
            placeholder="Что нужно сделать?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className={styles.addButton}>
            <Plus size={20} />
          </button>
        </form>
      </header>

      <div className={styles.list}>
        <AnimatePresence mode='popLayout'>
          {filteredTodos.map(todo => (
            <motion.div 
              key={todo.id} 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`${styles.item} ${todo.completed ? styles.completed : ''}`}
            >
              <button className={styles.toggle} onClick={() => toggleTodo(todo.id)}>
                {todo.completed ? <CheckCircle2 size={20} className={styles.checkIcon} /> : <Circle size={20} />}
              </button>
              
              <div className={styles.textContainer}>
                {editingId === todo.id ? (
                  <div className={styles.editForm}>
                    <input 
                      autoFocus
                      className={styles.editInput}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                    />
                    <div className={styles.editActions}>
                      <button onClick={() => saveEdit(todo.id)} className={styles.saveBtn}><Check size={16}/></button>
                      <button onClick={() => setEditingId(null)} className={styles.cancelBtn}><X size={16}/></button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className={styles.textRow}>
                      <span className={styles.text}>{todo.text}</span>
                      {todo.dueDate && (
                        <div className={`${styles.deadline} ${new Date(todo.dueDate) < new Date() && !todo.completed ? styles.deadlineOverdue : ''}`}>
                          <Calendar size={12} />
                          <span>{format(new Date(todo.dueDate), 'dd.MM')}</span>
                        </div>
                      )}
                    </div>
                    <div className={styles.meta}>
                      <span className={styles.date}>{format(new Date(todo.createdAt), 'dd.MM HH:mm')}</span>
                      <button 
                        className={`${styles.priority} ${styles['priority' + todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)]}`}
                        onClick={() => {
                          const priorities: Todo['priority'][] = ['low', 'medium', 'high'];
                          const next = priorities[(priorities.indexOf(todo.priority) + 1) % 3];
                          setPriority(todo.id, next);
                        }}
                      >
                        <AlertCircle size={12} />
                        <span>{todo.priority === 'high' ? 'Высокий' : todo.priority === 'medium' ? 'Средний' : 'Низкий'}</span>
                      </button>
                      {!todo.dueDate && !todo.completed && (
                        <button 
                          className={styles.date}
                          onClick={() => {
                            setSelectedTodoForDate(todo);
                            setShowDateModal(true);
                          }}
                        >
                          <Calendar size={12} />
                          <span>Установить срок</span>
                        </button>
                      )}
                      {todo.dueDate && !todo.completed && (
                        <button 
                          className={styles.deadline}
                          onClick={() => {
                            setSelectedTodoForDate(todo);
                            setShowDateModal(true);
                          }}
                        >
                          <Calendar size={12} />
                          <span>Изменить срок</span>
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className={styles.actions}>
                <button 
                  className={styles.edit}
                  onClick={() => startEditing(todo)}
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  className={`${styles.star} ${todo.important ? styles.starred : ''}`}
                  onClick={() => toggleImportant(todo.id)}
                >
                  <Star size={18} fill={todo.important ? "currentColor" : "none"} />
                </button>
                <button className={styles.delete} onClick={() => deleteTodo(todo.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredTodos.length === 0 && (
          <motion.div 
            className={styles.emptyState}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className={styles.emptyIcon}><CheckCircle2 size={48} /></div>
            <p>Нет задач. Самое время что-то запланировать!</p>
          </motion.div>
        )}
      </div>

      <DateModal 
        isOpen={showDateModal}
        onClose={() => {
          setShowDateModal(false);
          setSelectedTodoForDate(null);
        }}
        initialDate={selectedTodoForDate?.dueDate || null}
        onConfirm={(date) => {
          if (selectedTodoForDate) {
            setDueDate(selectedTodoForDate.id, date);
          }
        }}
      />
    </motion.div>
  );
};

export default TodoList;
