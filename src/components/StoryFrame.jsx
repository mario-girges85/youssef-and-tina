import { STORY_SCREENS } from '../story.js'

function StoryFrame({ data, screen, onBack, children }) {
  const activeIndex = STORY_SCREENS.indexOf(screen)
  return (
    <div className="story-shell">
      <header className="story-top">
        <span>{data.couple.groom.charAt(0)} + {data.couple.bride.charAt(0)}</span>
        <span>{data.wedding.dateLabel}</span>
      </header>
      <div className="chapter-progress" role="progressbar" aria-valuemin="1" aria-valuemax={STORY_SCREENS.length - 1} aria-valuenow={activeIndex} aria-label="Invitation progress">
        {STORY_SCREENS.slice(1).map((step, index) => <i className={index + 1 === activeIndex ? 'active' : ''} key={step} />)}
      </div>
      {screen === 'chat' && <p className="chapter-label">{data.story.chapterLabel}</p>}
      {children}
      <button className="back-link" type="button" onClick={onBack}>← {data.story.backLabel}</button>
      <footer className="story-footer">{data.story.footerLabel} · {data.couple.bride.toUpperCase()} &amp; {data.couple.groom.toUpperCase()}</footer>
    </div>
  )
}

export default StoryFrame
