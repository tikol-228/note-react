import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Github, Chrome, CheckCircle2, Loader2 } from 'lucide-react';
import styles from './EmailModal.module.css';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerify: (email: string) => void;
}

const EmailModal = ({ isOpen, onClose, onVerify }: EmailModalProps) => {
  const [loading, setLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [email, setEmail] = useState('');

  const handleOAuth = (provider: 'google' | 'github') => {
    setLoading(provider);
    
    // Имитация процесса OAuth
    setTimeout(() => {
      setLoading(null);
      setSuccess(true);
      const mockEmail = provider === 'google' ? 'user@gmail.com' : 'user@github.com';
      setEmail(mockEmail);
      
      setTimeout(() => {
        onVerify(mockEmail);
        setSuccess(false);
        onClose();
      }, 1500);
    }, 2000);
  };

  const handleManualVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setLoading('manual');
    setTimeout(() => {
      setLoading(null);
      setSuccess(true);
      setTimeout(() => {
        onVerify(email);
        setSuccess(false);
        onClose();
      }, 1500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay}>
          <motion.div 
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            <button className={styles.closeButton} onClick={onClose}>
              <X size={20} />
            </button>

            <div className={styles.header}>
              <div className={styles.iconWrapper}>
                <Mail size={24} className={styles.headerIcon} />
              </div>
              <h2 className={styles.title}>Верификация Email</h2>
              <p className={styles.subtitle}>Выберите удобный способ подтверждения</p>
            </div>

            {success ? (
              <motion.div 
                className={styles.successState}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle2 size={48} className={styles.successIcon} />
                <p className={styles.successText}>Email успешно подтвержден!</p>
                <p className={styles.emailResult}>{email}</p>
              </motion.div>
            ) : (
              <div className={styles.content}>
                <div className={styles.oauthGrid}>
                  <button 
                    className={`${styles.oauthButton} ${styles.google}`}
                    onClick={() => handleOAuth('google')}
                    disabled={!!loading}
                  >
                    {loading === 'google' ? (
                      <Loader2 size={18} className={styles.spin} />
                    ) : (
                      <Chrome size={18} />
                    )}
                    <span>Войти через Google</span>
                  </button>
                  
                  <button 
                    className={`${styles.oauthButton} ${styles.github}`}
                    onClick={() => handleOAuth('github')}
                    disabled={!!loading}
                  >
                    {loading === 'github' ? (
                      <Loader2 size={18} className={styles.spin} />
                    ) : (
                      <Github size={18} />
                    )}
                    <span>Войти через GitHub</span>
                  </button>
                </div>

                <div className={styles.divider}>
                  <span>или вручную</span>
                </div>

                <form className={styles.manualForm} onSubmit={handleManualVerify}>
                  <input 
                    type="email" 
                    placeholder="example@mail.com"
                    className={styles.input}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button 
                    type="submit" 
                    className={styles.submitButton}
                    disabled={!!loading}
                  >
                    {loading === 'manual' ? (
                      <Loader2 size={18} className={styles.spin} />
                    ) : (
                      'Подтвердить'
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EmailModal;
