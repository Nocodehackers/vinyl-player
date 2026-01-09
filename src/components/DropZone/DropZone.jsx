import { useRef } from 'react'
import { usePlayer } from '../../context/PlayerContext'
import { useDragAndDrop } from '../../hooks/useDragAndDrop'
import styles from './DropZone.module.css'

export function DropZone() {
  const fileInputRef = useRef(null)
  const { addTracks, playTrack, tracks } = usePlayer()

  const processFiles = (files) => {
    const newTracks = files.map(file => ({
      id: crypto.randomUUID(),
      name: file.name.replace(/\.[^/.]+$/, ''),
      url: URL.createObjectURL(file),
      file,
    }))
    addTracks(newTracks)

    // Auto-play first track if playlist was empty
    if (tracks.length === 0 && newTracks.length > 0) {
      setTimeout(() => playTrack(0), 100)
    }
  }

  const { isDragging, dragHandlers } = useDragAndDrop(processFiles)

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length > 0) {
      processFiles(files)
    }
    e.target.value = ''
  }

  return (
    <div
      className={`${styles.dropZone} ${isDragging ? styles.dragging : ''}`}
      onClick={handleClick}
      {...dragHandlers}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        onChange={handleFileChange}
        className={styles.hiddenInput}
      />
      <div className={styles.content}>
        <div className={styles.icon}>
          <div className={styles.vinylIcon}>
            <div className={styles.vinylHole} />
          </div>
        </div>
        <p className={styles.mainText}>
          {isDragging ? 'Suelta los archivos aqui' : 'Arrastra archivos de audio'}
        </p>
        <p className={styles.subText}>o haz clic para seleccionar</p>
        <p className={styles.formats}>MP3, WAV, OGG, M4A</p>
      </div>
    </div>
  )
}
