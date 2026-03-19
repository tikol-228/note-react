import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar as CalendarIcon } from 'lucide-react';
import styles from './DateModal.module.css';

interface DateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: string | null) => void;
  initialDate: string | null;
}

const DateModal = ({ isOpen, onClose, onConfirm, initialDate }: DateModalProps) => {
  const [selectedDate, setSelectedDate] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      if (initialDate) {
        setSelectedDate(initialDate.split('T')[0]);
      } else {
        setSelectedDate(new Date().toISOString().split('T')[0]);
      }
    }
  }, [isOpen, initialDate]);

  const handleConfirm = () => {
    if (selectedDate) {
      onConfirm(new Date(selectedDate).toISOString());
    } else {
      onConfirm(null);
    }
    onClose();
  };

  const handleClear = () => {
    onConfirm(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay} onClick={onClose}>
          <motion.div 
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.header}>
              <div className={styles.title}>
                <CalendarIcon size={20} className={styles.icon} />
                <span>Установить срок</span>
              </div>
              <button className={styles.closeBtn} onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            <div className={styles.content}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Выберите дату</label>
                <input 
                  type="date" 
                  className={styles.dateInput}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.footer}>
              <button className={styles.clearBtn} onClick={handleClear}>
                Сбросить
              </button>
              <div className={styles.actions}>
                <button className={styles.cancelBtn} onClick={onClose}>
                  Отмена
                </button>
                <button className={styles.confirmBtn} onClick={handleConfirm}>
                  Подтвердить
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DateModal;
