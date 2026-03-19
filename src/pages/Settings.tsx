import { useState, useEffect } from 'react';
import styles from './Settings.module.css';
import { storage, type Settings as SettingsType } from '../utils/storage';
import { useTheme } from '../context/ThemeContext';
import EmailModal from '../components/EmailModal';

const Settings = () => {
  const [settings, setSettingsState] = useState<SettingsType | null>(null);
  const { theme, toggleTheme, setAccentColor, accentColor } = useTheme();
  const [isEmailVerified, setIsEmailVerified] = useState<boolean>(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [email, setEmail] = useState<string>('your.email@example.com');

  useEffect(() => {
    const savedSettings = storage.getSettings();
    setSettingsState(savedSettings);
    setIsEmailVerified(savedSettings.isEmailVerified || false);
    
    // Получаем email из localStorage если он там есть (в объекте user)
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      if (userData.email) setEmail(userData.email);
    }
  }, []);

  const updateSettings = (updates: Partial<SettingsType>) => {
    if (!settings) return;
    const newSettings = { ...settings, ...updates };
    setSettingsState(newSettings);
    storage.saveSettings(newSettings);
  };

  const handleVerifyEmail = (verifiedEmail: string) => {
    setIsEmailVerified(true);
    setEmail(verifiedEmail);
    updateSettings({ isEmailVerified: true });

    // Также обновляем объект пользователя
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      localStorage.setItem('user', JSON.stringify({ ...userData, email: verifiedEmail }));
    }
  };

  const handleClearData = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setSettingsState(null);
    setIsEmailVerified(false);
    setEmail('your.email@example.com');
  };

  if (!settings) return null;

  const colors = ['#a855f7', '#3b82f6', '#22c55e', '#ef4444', '#f59e0b', '#ec4899'];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Настройки</h1>
        <p className={styles.subtitle}>Управление аккаунтом и приложением</p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Внешний вид</h2>
        
        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Акцентный цвет</span>
            <span className={styles.settingDescription}>Выберите основной цвет интерфейса</span>
          </div>
          <div className={styles.colorGrid}>
            {colors.map(color => (
              <button 
                key={color}
                className={`${styles.colorCircle} ${accentColor === color ? styles.activeColor : ''}`}
                style={{ background: color }}
                onClick={() => setAccentColor(color)}
              />
            ))}
          </div>
        </div>

        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Темная тема</span>
            <span className={styles.settingDescription}>Использовать темную тему для интерфейса</span>
          </div>
          <div 
            className={`${styles.toggle} ${theme === 'dark' ? styles.active : ''}`}
            onClick={toggleTheme}
          >
            <div className={styles.toggleThumb} />
          </div>
        </div>

        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Язык</span>
            <span className={styles.settingDescription}>Выберите предпочтительный язык</span>
          </div>
          <select 
            className={styles.select}
            value={settings.language}
            onChange={(e) => updateSettings({ language: e.target.value })}
          >
            <option value="Russian">Russian</option>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
          </select>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Общие</h2>
        
        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Уведомления</span>
            <span className={styles.settingDescription}>Получать оповещения о предстоящих задачах</span>
          </div>
          <div 
            className={`${styles.toggle} ${settings.notifications ? styles.active : ''}`}
            onClick={() => updateSettings({ notifications: !settings.notifications })}
          >
            <div className={styles.toggleThumb} />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Аккаунт</h2>
        
        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Электронная почта</span>
            <span className={styles.settingDescription}>{email}</span>
            <button 
              className={styles.verifyEmail}
              onClick={() => setIsEmailModalOpen(true)}
              disabled={isEmailVerified}>
              {isEmailVerified ? 'Email Verified' : 'Verify Email'}
            </button>
          </div>
        </div>

        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Опасная зона</span>
            <span className={styles.settingDescription}>Безвозвратно удалить аккаунт и все данные</span>
          </div>
          <button className={styles.dangerButton} onClick={handleClearData}>Clear All Data</button>
        </div>
      </section>

      <EmailModal 
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        onVerify={handleVerifyEmail}
      />
    </div>
  );
};

export default Settings;