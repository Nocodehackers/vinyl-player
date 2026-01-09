import { createContext, useContext, useCallback, useEffect } from 'react'
import { useAudioPlayer } from '../hooks/useAudioPlayer'
import { usePlaylist } from '../hooks/usePlaylist'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const audioPlayer = useAudioPlayer()
  const playlist = usePlaylist()

  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    volume,
    play,
    pause,
    togglePlay,
    seek,
    setVolume,
    loadTrack,
  } = audioPlayer

  const {
    tracks,
    currentTrack,
    currentIndex,
    shuffleMode,
    repeatMode,
    addTracks,
    removeTrack,
    clearPlaylist,
    nextTrack: playlistNextTrack,
    previousTrack: playlistPreviousTrack,
    selectTrack,
    toggleShuffle,
    toggleRepeat,
  } = playlist

  // Load track when currentIndex changes
  useEffect(() => {
    if (currentTrack) {
      loadTrack(currentTrack.url)
    }
  }, [currentTrack, loadTrack])

  // Handle track ended
  useEffect(() => {
    const audio = audioRef.current

    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0
        play()
      } else if (repeatMode === 'all' || currentIndex < tracks.length - 1) {
        const newIndex = playlistNextTrack()
        if (newIndex !== null) {
          setTimeout(() => play(), 100)
        }
      }
    }

    audio.addEventListener('ended', handleEnded)
    return () => audio.removeEventListener('ended', handleEnded)
  }, [audioRef, repeatMode, currentIndex, tracks.length, playlistNextTrack, play])

  const playTrack = useCallback((index) => {
    const result = selectTrack(index)
    if (result !== null) {
      setTimeout(() => play(), 100)
    }
  }, [selectTrack, play])

  const nextTrack = useCallback(() => {
    const newIndex = playlistNextTrack()
    if (newIndex !== null) {
      setTimeout(() => play(), 100)
    }
  }, [playlistNextTrack, play])

  const previousTrack = useCallback(() => {
    // If more than 3 seconds into song, restart it
    if (currentTime > 3) {
      seek(0)
    } else {
      const newIndex = playlistPreviousTrack()
      if (newIndex !== null) {
        setTimeout(() => play(), 100)
      }
    }
  }, [currentTime, seek, playlistPreviousTrack, play])

  const value = {
    // Audio state
    isPlaying,
    currentTime,
    duration,
    volume,

    // Playlist state
    tracks,
    currentTrack,
    currentIndex,
    shuffleMode,
    repeatMode,

    // Audio controls
    play,
    pause,
    togglePlay,
    seek,
    setVolume,

    // Playlist controls
    addTracks,
    removeTrack,
    clearPlaylist,
    playTrack,
    nextTrack,
    previousTrack,
    toggleShuffle,
    toggleRepeat,
  }

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider')
  }
  return context
}
