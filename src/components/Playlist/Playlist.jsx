import { usePlayer } from '../../context/PlayerContext'
import { PlaylistItem } from './PlaylistItem'
import styles from './Playlist.module.css'

const MusicNoteIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.3 }}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
)

export function Playlist() {
  const { tracks, currentIndex, playTrack, removeTrack, clearPlaylist } = usePlayer()

  if (tracks.length === 0) {
    return (
      <div className={styles.emptyPlaylist}>
        <div className={styles.emptyIcon}>
          <MusicNoteIcon />
        </div>
        <p className={styles.emptyTitle}>La playlist esta vacia</p>
        <p className={styles.emptySubtitle}>Agrega canciones para comenzar</p>
      </div>
    )
  }

  return (
    <div className={styles.playlist}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          Playlist
          <span className={styles.count}>({tracks.length})</span>
        </h3>
        <button
          className={styles.clearBtn}
          onClick={clearPlaylist}
          title="Clear playlist"
        >
          Limpiar
        </button>
      </div>
      <ul className={styles.list}>
        {tracks.map((track, index) => (
          <PlaylistItem
            key={track.id}
            track={track}
            index={index}
            isActive={index === currentIndex}
            onClick={() => playTrack(index)}
            onRemove={() => removeTrack(index)}
          />
        ))}
      </ul>
    </div>
  )
}
