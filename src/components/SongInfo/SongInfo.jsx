import { usePlayer } from '../../context/PlayerContext'
import { formatTime } from '../../utils/formatTime'
import styles from './SongInfo.module.css'

export function SongInfo() {
  const { currentTrack, currentTime, duration, isPlaying } = usePlayer()

  if (!currentTrack) {
    return (
      <div className={styles.songInfo}>
        <p className={styles.noSong}>Selecciona una cancion para reproducir</p>
      </div>
    )
  }

  return (
    <div className={styles.songInfo}>
      <div className={`${styles.indicator} ${isPlaying ? styles.playing : ''}`}>
        <span className={styles.dot} />
      </div>
      <div className={styles.details}>
        <h2 className={styles.title}>{currentTrack.name}</h2>
        <p className={styles.duration}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </p>
      </div>
    </div>
  )
}
