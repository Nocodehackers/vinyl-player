import { useState, useCallback } from 'react'

export function usePlaylist() {
  const [tracks, setTracks] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [shuffleMode, setShuffleMode] = useState(false)
  const [repeatMode, setRepeatMode] = useState('none') // 'none' | 'one' | 'all'

  const addTracks = useCallback((newTracks) => {
    setTracks(prev => [...prev, ...newTracks])
  }, [])

  const removeTrack = useCallback((index) => {
    setTracks(prev => {
      const newTracks = prev.filter((_, i) => i !== index)
      return newTracks
    })
    setCurrentIndex(prev => {
      if (index < prev) return prev - 1
      if (index === prev && prev >= tracks.length - 1) return Math.max(0, prev - 1)
      return prev
    })
  }, [tracks.length])

  const clearPlaylist = useCallback(() => {
    setTracks([])
    setCurrentIndex(0)
  }, [])

  const getRandomIndex = useCallback((excludeIndex) => {
    if (tracks.length <= 1) return 0
    let newIndex
    do {
      newIndex = Math.floor(Math.random() * tracks.length)
    } while (newIndex === excludeIndex)
    return newIndex
  }, [tracks.length])

  const nextTrack = useCallback(() => {
    if (tracks.length === 0) return null

    let newIndex
    if (shuffleMode) {
      newIndex = getRandomIndex(currentIndex)
    } else {
      newIndex = (currentIndex + 1) % tracks.length
    }

    setCurrentIndex(newIndex)
    return newIndex
  }, [tracks.length, currentIndex, shuffleMode, getRandomIndex])

  const previousTrack = useCallback(() => {
    if (tracks.length === 0) return null

    let newIndex
    if (shuffleMode) {
      newIndex = getRandomIndex(currentIndex)
    } else {
      newIndex = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1
    }

    setCurrentIndex(newIndex)
    return newIndex
  }, [tracks.length, currentIndex, shuffleMode, getRandomIndex])

  const toggleShuffle = useCallback(() => {
    setShuffleMode(prev => !prev)
  }, [])

  const toggleRepeat = useCallback(() => {
    setRepeatMode(prev => {
      if (prev === 'none') return 'all'
      if (prev === 'all') return 'one'
      return 'none'
    })
  }, [])

  const selectTrack = useCallback((index) => {
    if (index >= 0 && index < tracks.length) {
      setCurrentIndex(index)
      return index
    }
    return null
  }, [tracks.length])

  return {
    tracks,
    currentTrack: tracks[currentIndex] || null,
    currentIndex,
    shuffleMode,
    repeatMode,
    addTracks,
    removeTrack,
    clearPlaylist,
    nextTrack,
    previousTrack,
    selectTrack,
    setCurrentIndex,
    toggleShuffle,
    toggleRepeat,
  }
}
