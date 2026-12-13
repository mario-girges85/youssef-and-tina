import { useEffect, useState } from 'react'
import data from './data.json'
import FloralBackground from './components/FloralBackground.jsx'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import ChatScreen from './components/ChatScreen.jsx'
import FlashbackScreen from './components/FlashbackScreen.jsx'
import PhotoStoryScreen from './components/PhotoStoryScreen.jsx'
import CountdownScreen from './components/CountdownScreen.jsx'
import ForeverScreen from './components/ForeverScreen.jsx'
import MessagesScreen from './components/MessagesScreen.jsx'
import GuestMessageScreen from './components/GuestMessageScreen.jsx'
import EventDetailsScreen from './components/EventDetailsScreen.jsx'
import RsvpScreen from './components/RsvpScreen.jsx'
import StoryFrame from './components/StoryFrame.jsx'
import './App.css'

function App() {
  const [screen, setScreen] = useState('welcome')
  const [messageDeleted, setMessageDeleted] = useState(false)
  const [now, setNow] = useState(0)
  const guestName = new URLSearchParams(window.location.search).get('guest') || 'Dear guest'
  const groomFirstName = data.couple.groom.split(' ')[0]
  const brideFirstName = data.couple.bride.split(' ')[0]
  const theme = Object.fromEntries(Object.entries(data.palette).map(([name, value]) => [`--${name}`, value]))

  useEffect(() => {
    let intervalId
    const timeoutId = window.setTimeout(() => {
      setNow(Date.now())
      intervalId = window.setInterval(() => setNow(Date.now()), 1000)
    }, 0)
    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
    }
  }, [])

  function goBack() {
    const previousScreen = { chat: 'welcome', flashback: 'chat', photos: 'flashback', countdown: 'photos', forever: 'countdown', messages: 'forever', 'guest-message': 'messages', 'event-details': 'guest-message', rsvp: 'event-details' }
    setScreen(previousScreen[screen] || 'welcome')
  }

  return (
    <main className={`invitation invitation--${screen}`} style={theme}>
      <FloralBackground palette={data.palette} />
      {screen === 'welcome' ? (
        <WelcomeScreen data={data} guestName={guestName} groomFirstName={groomFirstName} brideFirstName={brideFirstName} onOpen={() => setScreen('chat')} />
      ) : (
        <StoryFrame data={data} screen={screen} onBack={goBack}>
          {screen === 'chat' && <ChatScreen data={data} guestName={guestName} groomFirstName={groomFirstName} brideFirstName={brideFirstName} messageDeleted={messageDeleted} onUnsend={() => setMessageDeleted(true)} onContinue={() => setScreen('flashback')} />}
          {screen === 'flashback' && <FlashbackScreen data={data} groomFirstName={groomFirstName} brideFirstName={brideFirstName} onContinue={() => setScreen('photos')} />}
          {screen === 'photos' && <PhotoStoryScreen data={data} onContinue={() => setScreen('countdown')} />}
          {screen === 'countdown' && <CountdownScreen data={data} now={now} onContinue={() => setScreen('forever')} />}
          {screen === 'forever' && <ForeverScreen data={data} onContinue={() => setScreen('messages')} />}
          {screen === 'messages' && <MessagesScreen data={data} onContinue={() => setScreen('guest-message')} />}
          {screen === 'guest-message' && <GuestMessageScreen data={data} onContinue={() => setScreen('event-details')} />}
          {screen === 'event-details' && <EventDetailsScreen data={data} onContinue={() => setScreen('rsvp')} />}
          {screen === 'rsvp' && <RsvpScreen data={data} guestName={guestName} />}
        </StoryFrame>
      )}
    </main>
  )
}

export default App
