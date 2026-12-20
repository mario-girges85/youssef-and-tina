function CountdownScreen({ data, now, onContinue }) {
  const remaining = Math.max(0, new Date(data.wedding.date).getTime() - now)
  const countdownUnits = data.story.countdownUnits ?? []
  const units = [
    [countdownUnits[0], Math.floor(remaining / 86400000)],
    [countdownUnits[1], Math.floor(remaining / 3600000) % 24],
    [countdownUnits[2], Math.floor(remaining / 60000) % 60],
    [countdownUnits[3], Math.floor(remaining / 1000) % 60],
  ].filter(([label]) => label)

  return (
    <section className="countdown-screen" aria-label="Wedding countdown">
      <p className="countdown-kicker">{data.story.countdownKicker}</p>
      <h1>{data.story.countdownTitle}</h1>
      <div className="countdown-date">{data.wedding.dateLabel}</div>
      <div className="countdown-grid">
        {units.map(([label, value]) => (
          <div key={label}>
            <strong>{now ? String(value).padStart(2, '0') : '--'}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-note">{data.story.countdownNote}</p>
      <button className="unsend-button countdown-continue" type="button" onClick={onContinue}>{data.story.foreverButton} →</button>
    </section>
  )
}

export default CountdownScreen
