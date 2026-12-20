export const STORY_SCREENS = [
  'welcome',
  'chat',
  'flashback',
  'photos',
  'countdown',
  'forever',
  'messages',
  'guest-message',
  'event-details',
  'rsvp',
]

export function getPreviousScreen(screen) {
  const index = STORY_SCREENS.indexOf(screen)
  return index > 1 ? STORY_SCREENS[index - 1] : 'welcome'
}

export function getGuestName(fallback = '', search = window.location.search) {
  const params = new URLSearchParams(search)
  return params.get('to')?.trim() || params.get('guest')?.trim() || fallback || ''
}

export function createTheme(palette) {
  return Object.fromEntries(
    Object.entries(palette).map(([name, value]) => [`--${name}`, value]),
  )
}
