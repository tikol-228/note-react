import styles from './AuthToasts.module.css';

type ToastType = "success" | "error" | "info"

type ToastItem = {
  id: number
  text: string
  type?: ToastType
}

type AuthToastsProps = {
  toasts: ToastItem[]
  onDismiss: (id: number) => void
}

const authToasts = ({ toasts, onDismiss }: AuthToastsProps) => {
  return (
    <div className={styles.container}>
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${styles.toast} ${styles[toast.type || 'info']}`}
        >
          <span>{toast.text}</span>
          <button
            className={styles.closeBtn}
            onClick={() => onDismiss(toast.id)}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}

export default authToasts