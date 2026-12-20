function StoryOpeningScreen({ data, guestName, onBegin }) {
  const { opening } = data.story

  return (
    <section className="story-opening" aria-label={opening.ariaLabel}>
      <p className="opening-greeting">{opening.greetingPrefix} {guestName}</p>
      <p className="opening-intro">{opening.intro.replace('{groom}', data.couple.groom.split(' ')[0]).replace('{bride}', data.couple.bride.split(' ')[0])}</p>
      <p className="opening-highlight">{opening.highlight}</p>
      <p className="opening-question">{opening.question}</p>
      <button className="open-chat opening-button" type="button" onClick={onBegin}>
        {opening.buttonLabel}
      </button>
    </section>
  )
}

export default StoryOpeningScreen
