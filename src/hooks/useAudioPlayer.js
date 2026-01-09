import { useState, useRef, useEffect, useCallback } from 'react'

export function useAudioPlayer() {
  const audioRef = useRef(new Audio())
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(0.7)

  const play = useCallback(() => {
    const audio = audioRef.current
    if (audio.src) {
      audio.play().then(() => {
        setIsPlaying(true)
      }).catch(error => {
        console.error('Error playing audio:', error)
      })
    }
  }, [])

  const pause = useCallback(() => {
    audioRef.current.pause()
    setIsPlaying(false)
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }, [isPlaying, play, pause])

  const seek = useCallback((time) => {
    const audio = audioRef.current
    if (isFinite(time) && time >= 0) {
      audio.currentTime = Math.min(time, audio.duration || 0)
    }
  }, [])

  const setVolume = useCallback((value) => {
    const clampedValue = Math.max(0, Math.min(1, value))
    audioRef.current.volume = clampedValue
    setVolumeState(clampedValue)
  }, [])

  const loadTrack = useCallback((url) => {
    const audio = audioRef.current
    audio.src = url
    audio.load()
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(false)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    audio.volume = volume

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
    }

    const handlePlay = () => {
      setIsPlaying(true)
    }

    const handlePause = () => {
      setIsPlaying(false)
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
    }
  }, [volume])

  return {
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
  }
}
