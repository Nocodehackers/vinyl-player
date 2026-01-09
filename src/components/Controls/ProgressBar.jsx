import { usePlayer } from '../../context/PlayerContext'
import { formatTime } from '../../utils/formatTime'
import styles from './Controls.module.css'

export function ProgressBar() {
  const { currentTime, duration, seek } = usePlayer()
  const progress = duration ? (currentTime / duration) * 100 : 0

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    seek(percent * duration)
  }

  const handleDrag = (e) => {
    if (e.buttons !== 1) return
    handleClick(e)
  }

  return (
    <div className={styles.progressContainer}>
      <span className={styles.time}>{formatTime(currentTime)}</span>
      <div
        className={styles.progressBar}
        onClick={handleClick}
        onMouseMove={handleDrag}
      >
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
        <div
          className={styles.progressHandle}
          style={{ left: `${progress}%` }}
        />
      </div>
      <span className={styles.time}>{formatTime(duration)}</span>
    </div>
  )
}
