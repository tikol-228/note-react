import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, CheckCircle2, Clock } from 'lucide-react';
import styles from './Productivity.module.css';
import type { Todo } from '../utils/storage';

interface ProductivityProps {
  todos: Todo[];
}

const Productivity = ({ todos }: ProductivityProps) => {
  const completed = todos.filter(t => t.completed).length;
  const total = todos.length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const today = new Date().toISOString().split('T')[0];
  const completedToday = todos.filter(t => t.completed && t.createdAt.split('T')[0] === today).length;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Продуктивность</h1>
        <p className={styles.subtitle}>Ваши достижения и статистика</p>
      </header>

      <div className={styles.grid}>
        <motion.div 
          className={styles.statCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className={`${styles.statIcon} ${styles.iconPurple}`}>
            <CheckCircle2 size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Всего выполнено</span>
            <span className={styles.statValue}>{completed}</span>
          </div>
        </motion.div>

        <motion.div 
          className={styles.statCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className={`${styles.statIcon} ${styles.iconGreen}`}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Процент успеха</span>
            <span className={styles.statValue}>{rate}%</span>
          </div>
        </motion.div>

        <motion.div 
          className={styles.statCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className={`${styles.statIcon} ${styles.iconBlue}`}>
            <Clock size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Сегодня</span>
            <span className={styles.statValue}>{completedToday}</span>
          </div>
        </motion.div>

        <motion.div 
          className={styles.statCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className={`${styles.statIcon} ${styles.iconPink}`}>
            <BarChart3 size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Активные задачи</span>
            <span className={styles.statValue}>{total - completed}</span>
          </div>
        </motion.div>
      </div>

      <div className={styles.chartSection}>
        <h2 className={styles.sectionTitle}>Обзор активности</h2>
        <div className={styles.chartPlaceholder}>
          <p>Детальный график активности будет доступен при накоплении данных за 7 дней.</p>
        </div>
      </div>
    </div>
  );
};

export default Productivity;
