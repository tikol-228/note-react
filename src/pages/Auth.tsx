import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import styles from "./Auth.module.css"
import AuthToasts from "../toasts/AuthToasts"
import { motion } from "framer-motion"
import { Github, Chrome, Loader2 } from "lucide-react"

type ToastType = "success" | "error" | "info"

type ToastItem = {
  id: number
  text: string
  type?: ToastType
}

export default function Auth() {
  const [username, setUsername] = useState("")
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [loading, setLoading] = useState<string | null>(null)
  const navigate = useNavigate()

  const addToast = (text: string, type: ToastType = "info") => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, text, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 4000)
  }

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  useEffect(() => {
    if (localStorage.getItem("user")) {
      navigate("/app")
    }
  }, [navigate])

  const handleLogin = (name: string, email?: string) => {
    try {
      localStorage.setItem("token", "local-session-active");
      localStorage.setItem("user", JSON.stringify({ 
        username: name,
        email: email || null,
        joinedAt: new Date().toISOString(),
        isEmailVerified: !!email
      }));
      
      addToast(`Добро пожаловать, ${name}!`, "success");
      setTimeout(() => {
        window.location.href = "/app";
      }, 500);
    } catch (err: any) {
      addToast("Ошибка сохранения данных", "error");
      setLoading(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) {
      addToast("Пожалуйста, введите ваше имя", "error")
      return
    }

    setLoading("manual");
    setTimeout(() => handleLogin(username.trim()), 600);
  };

  const handleOAuth = (provider: 'google' | 'github') => {
    setLoading(provider);
    setTimeout(() => {
      const mockName = provider === 'google' ? 'Google User' : 'GitHub User';
      const mockEmail = provider === 'google' ? 'user@gmail.com' : 'user@github.com';
      handleLogin(mockName, mockEmail);
    }, 1500);
  };

  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className={styles.backgroundGlow} />
      <div className={styles.authCard}>
        <div className={styles.header}>
          <h1 className={styles.title}>NoteTasks</h1>
          <p className={styles.subtitle}>Персональный менеджер задач</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Как вас зовут?</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Введите ваше имя"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              disabled={!!loading}
            />
          </div>

          <button 
            type="submit" 
            className={styles.button}
            disabled={!!loading}
          >
            {loading === "manual" ? <Loader2 className={styles.spin} size={20} /> : "Начать работу"}
          </button>
        </form>

        <div className={styles.divider}>
          <span>или через соцсети</span>
        </div>

        <div className={styles.oauthContainer}>
          <button 
            className={`${styles.oauthButton} ${styles.google}`}
            onClick={() => handleOAuth('google')}
            disabled={!!loading}
          >
            {loading === 'google' ? <Loader2 className={styles.spin} size={20} /> : <Chrome size={20} />}
          </button>
          <button 
            className={`${styles.oauthButton} ${styles.github}`}
            onClick={() => handleOAuth('github')}
            disabled={!!loading}
          >
            {loading === 'github' ? <Loader2 className={styles.spin} size={20} /> : <Github size={20} />}
          </button>
        </div>

        <p className={styles.switchMode}>
          Ваши данные хранятся локально на этом устройстве.
        </p>
      </div>
      
      <AuthToasts toasts={toasts} onDismiss={removeToast} />
    </motion.div>
  )
}
