import styles from './Playlist.module.css'

export function PlaylistItem({ track, index, isActive, onClick, onRemove }) {
  const handleRemove = (e) => {
    e.stopPropagation()
    onRemove()
  }

  return (
    <li
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={onClick}
    >
      <div className={styles.itemIndex}>
        {isActive ? (
          <span className={styles.playingIndicator}>
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </span>
        ) : (
          <span className={styles.number}>{index + 1}</span>
        )}
      </div>
      <div className={styles.itemInfo}>
        <span className={styles.itemName}>{track.name}</span>
      </div>
      <button
        className={styles.removeBtn}
        onClick={handleRemove}
        title="Remove from playlist"
      >
        ×
      </button>
    </li>
  )
}
