const SCREEN_STEPS = ['welcome', 'chat', 'flashback', 'photos', 'countdown', 'forever', 'messages', 'guest-message', 'event-details', 'rsvp']

function StoryFrame({ data, screen, onBack, children }) {
  const activeIndex = SCREEN_STEPS.indexOf(screen)
  return (
    <div className="story-shell">
      <header className="story-top">
        <span>{data.couple.groom.charAt(0)} + {data.couple.bride.charAt(0)}</span>
        <span>{data.wedding.dateLabel}</span>
      </header>
      <div className="chapter-progress" role="progressbar" aria-valuemin="1" aria-valuemax={SCREEN_STEPS.length - 1} aria-valuenow={activeIndex} aria-label="Invitation progress">
        {SCREEN_STEPS.slice(1).map((step, index) => <i className={index + 1 === activeIndex ? 'active' : ''} key={step} />)}
      </div>
      {screen === 'chat' && <p className="chapter-label">A LITTLE STORY, JUST FOR YOU</p>}
      {children}
      <button className="back-link" type="button" onClick={onBack}>← Back</button>
      <footer className="story-footer">MADE WITH LOVE · {data.couple.bride.toUpperCase()} &amp; {data.couple.groom.toUpperCase()}</footer>
    </div>
  )
}

export default StoryFrame
