import { usePlayer } from '../../context/PlayerContext'
import { ProgressBar } from './ProgressBar'
import { VolumeSlider } from './VolumeSlider'
import styles from './Controls.module.css'

// Iconos SVG minimalistas
const ShuffleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 3 21 3 21 8" />
    <line x1="4" y1="20" x2="21" y2="3" />
    <polyline points="21 16 21 21 16 21" />
    <line x1="15" y1="15" x2="21" y2="21" />
    <line x1="4" y1="4" x2="9" y2="9" />
  </svg>
)

const PrevIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <rect x="3" y="5" width="2" height="14" rx="1" />
    <path d="M19 5.5v13a1 1 0 01-1.6.8l-9-6.5a1 1 0 010-1.6l9-6.5a1 1 0 011.6.8z" />
  </svg>
)

const NextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <rect x="19" y="5" width="2" height="14" rx="1" />
    <path d="M5 5.5v13a1 1 0 001.6.8l9-6.5a1 1 0 000-1.6l-9-6.5A1 1 0 005 5.5z" />
  </svg>
)

const PlayIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 4.5v15a1 1 0 001.5.86l12-7.5a1 1 0 000-1.72l-12-7.5A1 1 0 006 4.5z" />
  </svg>
)

const PauseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <rect x="5" y="4" width="4" height="16" rx="1" />
    <rect x="15" y="4" width="4" height="16" rx="1" />
  </svg>
)

const RepeatIcon = ({ mode }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="17 1 21 5 17 9" />
    <path d="M3 11V9a4 4 0 014-4h14" />
    <polyline points="7 23 3 19 7 15" />
    <path d="M21 13v2a4 4 0 01-4 4H3" />
    {mode === 'one' && <text x="12" y="14" fontSize="8" fill="currentColor" textAnchor="middle">1</text>}
  </svg>
)

export function Controls() {
  const {
    isPlaying,
    togglePlay,
    nextTrack,
    previousTrack,
    shuffleMode,
    repeatMode,
    toggleShuffle,
    toggleRepeat,
    currentTrack,
  } = usePlayer()

  return (
    <div className={styles.controls}>
      <ProgressBar />

      <div className={styles.mainControls}>
        <button
          className={`${styles.controlBtn} ${shuffleMode ? styles.active : ''}`}
          onClick={toggleShuffle}
          title="Shuffle"
        >
          <ShuffleIcon />
        </button>

        <button
          className={styles.controlBtn}
          onClick={previousTrack}
          title="Previous"
          disabled={!currentTrack}
        >
          <PrevIcon />
        </button>

        <button
          className={`${styles.playBtn} ${isPlaying ? styles.playing : ''}`}
          onClick={togglePlay}
          title={isPlaying ? 'Pause' : 'Play'}
          disabled={!currentTrack}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        <button
          className={styles.controlBtn}
          onClick={nextTrack}
          title="Next"
          disabled={!currentTrack}
        >
          <NextIcon />
        </button>

        <button
          className={`${styles.controlBtn} ${repeatMode !== 'none' ? styles.active : ''}`}
          onClick={toggleRepeat}
          title={`Repeat: ${repeatMode}`}
        >
          <RepeatIcon mode={repeatMode} />
        </button>
      </div>

      <VolumeSlider />
    </div>
  )
}
