import { PlayerProvider } from './context/PlayerContext'
import { Turntable } from './components/Turntable/Turntable'
import { Controls } from './components/Controls/Controls'
import { Playlist } from './components/Playlist/Playlist'
import { DropZone } from './components/DropZone/DropZone'
import { SongInfo } from './components/SongInfo/SongInfo'
import styles from './App.module.css'

function App() {
  return (
    <PlayerProvider>
      <div className={styles.app}>
        <header className={styles.header}>
          <h1 className={styles.title}>Vinyl</h1>
          <p className={styles.subtitle}>Music Player</p>
        </header>

        <main className={styles.main}>
          <section className={styles.playerSection}>
            <Turntable />
            <SongInfo />
            <Controls />
          </section>

          <aside className={styles.sidebar}>
            <DropZone />
            <Playlist />
          </aside>
        </main>

        <footer className={styles.footer}>
          <p>Drop audio files to start playing</p>
        </footer>
      </div>
    </PlayerProvider>
  )
}

export default App
