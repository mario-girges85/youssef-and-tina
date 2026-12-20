import { useEffect, useRef, useState } from 'react'

function BackgroundMusic({ data }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const track = data.music

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !track?.src) return undefined

    const startMusic = () => {
      audio.play().catch(() => {})
      window.removeEventListener('pointerdown', startMusic)
      window.removeEventListener('keydown', startMusic)
    }

    audio.play().catch(() => {})
    window.addEventListener('pointerdown', startMusic, { once: true })
    window.addEventListener('keydown', startMusic, { once: true })
    return () => {
      window.removeEventListener('pointerdown', startMusic)
      window.removeEventListener('keydown', startMusic)
    }
  }, [track?.src])

  if (!track?.src) return null

  async function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src={track.src} loop preload="auto" onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      <button className="music-toggle" type="button" onClick={togglePlayback} aria-label={playing ? track.pauseLabel : track.playLabel}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
        {playing ? track.pauseLabel : track.playLabel}
      </button>
    </>
  )
}

export default BackgroundMusic
