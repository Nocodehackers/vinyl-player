import { VinylRecord } from './VinylRecord'
import { ToneArm } from './ToneArm'
import styles from './Turntable.module.css'

export function Turntable() {
  return (
    <div className={styles.turntable}>
      <div className={styles.woodBase}>
        <div className={styles.hinges}>
          <div className={styles.hinge} />
          <div className={styles.hinge} />
        </div>

        <div className={styles.platterArea}>
          <div className={styles.platter}>
            <div className={styles.feltMat}>
              <VinylRecord />
            </div>
            <div className={styles.spindle} />
          </div>
        </div>

        <ToneArm />

        <div className={styles.powerLight} />

        <div className={styles.brandPlate}>
          <span>VINTAGE</span>
        </div>
      </div>
    </div>
  )
}
