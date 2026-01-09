import { usePlayer } from '../../context/PlayerContext'
import styles from './VinylRecord.module.css'

export function VinylRecord() {
  const { isPlaying, currentTrack } = usePlayer()

  return (
    <div className={`${styles.vinyl} ${isPlaying ? styles.spinning : ''}`}>
      <div className={styles.grooves}>
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className={styles.groove}
            style={{ '--groove-index': i }}
          />
        ))}
      </div>
      <div className={styles.label}>
        <div className={styles.labelInner}>
          <span className={styles.labelText}>
            {currentTrack?.name || 'Vinyl Player'}
          </span>
        </div>
      </div>
      <div className={styles.centerHole} />
    </div>
  )
}
