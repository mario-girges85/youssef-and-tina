import { useRef, useState } from 'react'

function BackgroundMusic({ data, audioRef }) {
  const internalAudioRef = useRef(null)
  const activeAudioRef = audioRef ?? internalAudioRef
  const [playing, setPlaying] = useState(false)
  const track = data.music

  if (!track?.src) return null

  async function togglePlayback() {
    const audio = activeAudioRef.current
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
      <audio ref={activeAudioRef} src={track.src} loop preload="auto" onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      <button className="music-toggle" type="button" onClick={togglePlayback} aria-label={playing ? track.pauseLabel : track.playLabel}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
        {playing ? track.pauseLabel : track.playLabel}
      </button>
    </>
  )
}

export default BackgroundMusic
