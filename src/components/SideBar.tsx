import { useState, type FormEvent } from 'react'
import {
  CalendarDays,
  CheckCheck,
  Home,
  Lightbulb,
  NotebookPen,
  Settings,
  Star,
  Plus,
  Trash2,
  Briefcase,
  User,
  Rocket,
  Palette,
  LogOut,
  BarChart3,
} from 'lucide-react'
import styles from './SideBar.module.css'
import type { Folder } from '../utils/storage'

export type SidebarViewId = 'all' | 'today' | 'important' | 'completed' | 'settings' | 'productivity'

export type SidebarViewItem = {
  id: Exclude<SidebarViewId, 'settings'>
  label: string
  count: number
}

type SideBarProps = {
  views: SidebarViewItem[]
  folders: Folder[]
  selectedViewId: SidebarViewId | null
  selectedFolderId: string | null
  openTasksCount: number
  completionRate: number
  tipText: string
  onSelectView: (viewId: SidebarViewId) => void
  onSelectFolder: (folderId: string) => void
  onAddFolder: (name: string) => void
  onDeleteFolder: (folderId: string) => void
  onLogout: () => void
}

const navIcons = {
  all: Home,
  today: CalendarDays,
  important: Star,
  completed: CheckCheck,
  productivity: BarChart3,
}

const folderIcons = {
  personal: User,
  work: Briefcase,
  projects: Rocket,
  creative: Palette,
  default: Briefcase,
}

const SideBar = ({
  views,
  folders,
  selectedViewId,
  selectedFolderId,
  openTasksCount,
  completionRate,
  tipText,
  onSelectView,
  onSelectFolder,
  onAddFolder,
  onDeleteFolder,
  onLogout,
}: SideBarProps) => {
  const [isAddingFolder, setIsAddingFolder] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')

  const handleSubmitFolder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedName = newFolderName.trim()
    if (!trimmedName) return
    onAddFolder(trimmedName)
    setNewFolderName('')
    setIsAddingFolder(false)
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brandCard}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <NotebookPen size={18} />
          </div>
          <div>
            <span className={styles.brandName}>NoteTasks</span>
            <p className={styles.brandMeta}>Organize your flow.</p>
          </div>
        </div>

        <div className={styles.overviewRow}>
          <div className={styles.metricCard}>
            <span className={styles.metricLabel}>Tasks</span>
            <strong className={styles.metricValue}>{openTasksCount}</strong>
          </div>
          <div className={styles.metricCard}>
            <span className={styles.metricLabel}>Progress</span>
            <strong className={styles.metricValue}>{completionRate}%</strong>
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionLabel}>Workspace</div>
        <div className={styles.menuList}>
          {views.map((view) => {
            const Icon = navIcons[view.id]
            const isActive = selectedFolderId === null && selectedViewId === view.id
            return (
              <button
                key={view.id}
                type="button"
                className={`${styles.menuItem} ${isActive ? styles.active : ''}`}
                onClick={() => onSelectView(view.id)}
              >
                <span className={styles.itemContent}>
                  <Icon className={styles.icon} size={18} />
                  <span>{view.label}</span>
                </span>
                <span className={styles.itemCount}>{view.count}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Contexts</div>
          <button 
            className={styles.addButton} 
            onClick={() => setIsAddingFolder(true)}
            aria-label="Add context"
          >
            <Plus size={16} />
          </button>
        </div>

        {isAddingFolder && (
          <form className={styles.addForm} onSubmit={handleSubmitFolder}>
            <input
              className={styles.textInput}
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Context name..."
              autoFocus
            />
            <div className={styles.formActions}>
              <button type="submit" className={styles.primaryAction}>Add</button>
              <button type="button" className={styles.secondaryAction} onClick={() => setIsAddingFolder(false)}>Cancel</button>
            </div>
          </form>
        )}

        <div className={styles.folderList}>
          {folders.map((folder) => {
            const Icon = folderIcons[folder.icon as keyof typeof folderIcons] || folderIcons.default
            const isActive = selectedFolderId === folder.id
            return (
              <button
                key={folder.id}
                className={`${styles.folderButton} ${isActive ? styles.activeFolder : ''}`}
                onClick={() => onSelectFolder(folder.id)}
                style={{ '--folder-accent': folder.accent } as React.CSSProperties}
              >
                <div className={styles.folderMeta}>
                  <div className={styles.folderAccent} />
                  <Icon size={18} className={styles.icon} />
                  <span className={styles.folderName}>{folder.label}</span>
                </div>
                <div className={styles.folderActions}>
                  <button 
                    className={styles.deleteButton}
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteFolder(folder.id)
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <div className={styles.tip}>
        <div className={styles.tipTitle}>
          <Lightbulb size={16} />
          <span>Tip of the day</span>
        </div>
        <p className={styles.tipText}>{tipText}</p>
      </div>

      <div className={styles.bottomActions}>
        <button
          type="button"
          className={`${styles.settingsButton} ${selectedViewId === 'settings' ? styles.active : ''}`}
          onClick={() => onSelectView('settings')}
        >
          <span className={styles.itemContent}>
            <Settings className={styles.icon} size={18} />
            <span>Settings</span>
          </span>
        </button>
        <button
          type="button"
          className={styles.logoutButton}
          onClick={onLogout}
        >
          <LogOut className={styles.icon} size={18} />
        </button>
      </div>
    </aside>
  )
}

export default SideBar

