import { usePlayer } from '../../context/PlayerContext'
import styles from './ToneArm.module.css'

export function ToneArm() {
  const { isPlaying } = usePlayer()

  return (
    <div className={`${styles.armContainer} ${isPlaying ? styles.playing : ''}`}>
      <div className={styles.armBase}>
        <div className={styles.armPivot} />
      </div>
      <div className={styles.arm}>
        <div className={styles.counterweight} />
        <div className={styles.headshell}>
          <div className={styles.cartridge} />
          <div className={styles.stylus} />
        </div>
      </div>
    </div>
  )
}
