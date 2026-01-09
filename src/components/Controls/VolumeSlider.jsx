import { usePlayer } from '../../context/PlayerContext'
import styles from './Controls.module.css'

const VolumeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
)

const VolumeLowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 010 7.07" />
  </svg>
)

const VolumeHighIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" />
  </svg>
)

export function VolumeSlider() {
  const { volume, setVolume } = usePlayer()

  const getVolumeIcon = () => {
    if (volume === 0) return <VolumeOffIcon />
    if (volume < 0.5) return <VolumeLowIcon />
    return <VolumeHighIcon />
  }

  const toggleMute = () => {
    setVolume(volume === 0 ? 0.7 : 0)
  }

  return (
    <div className={styles.volumeContainer}>
      <button
        className={styles.volumeIcon}
        onClick={toggleMute}
        title={volume === 0 ? 'Unmute' : 'Mute'}
      >
        {getVolumeIcon()}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={(e) => setVolume(parseFloat(e.target.value))}
        className={styles.volumeSlider}
      />
    </div>
  )
}
