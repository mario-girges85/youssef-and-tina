import { useEffect, useRef, useState } from "react";
import data from "./data.json";
import FloralBackground from "./components/FloralBackground.jsx";
import WelcomeScreen from "./components/WelcomeScreen.jsx";
import ChatScreen from "./components/ChatScreen.jsx";
import FlashbackScreen from "./components/FlashbackScreen.jsx";
import PhotoStoryScreen from "./components/PhotoStoryScreen.jsx";
import CountdownScreen from "./components/CountdownScreen.jsx";
import ForeverScreen from "./components/ForeverScreen.jsx";
import MessagesScreen from "./components/MessagesScreen.jsx";
import GuestMessageScreen from "./components/GuestMessageScreen.jsx";
import EventDetailsScreen from "./components/EventDetailsScreen.jsx";
import RsvpScreen from "./components/RsvpScreen.jsx";
import StoryFrame from "./components/StoryFrame.jsx";
import BackgroundMusic from "./components/BackgroundMusic.jsx";
import StoryOpeningScreen from "./components/StoryOpeningScreen.jsx";
import { createTheme, getGuestName, getPreviousScreen } from "./story.js";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("opening");
  const [messageDeleted, setMessageDeleted] = useState(false);
  const [now, setNow] = useState(0);
  const audioRef = useRef(null);
  const guestName = getGuestName(
    data.story.guestFallback,
    window.location.search,
  );
  const groomFirstName = data.couple.groom.split(" ")[0];
  const brideFirstName = data.couple.bride.split(" ")[0];
  const theme = createTheme(data.palette);

  useEffect(() => {
    // Warm both galleries while the guest moves through the earlier story screens.
    [...(data.photoStoryPhotos ?? []), ...(data.photos ?? [])].forEach((src) => {
      const image = new Image();
      image.decoding = "async";
      image.src = src;
    });

    let intervalId;
    const timeoutId = window.setTimeout(() => {
      setNow(Date.now());
      intervalId = window.setInterval(() => setNow(Date.now()), 1000);
    }, 0);
    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  function goBack() {
    setScreen(getPreviousScreen(screen));
  }

  return (
    <main className={`invitation invitation--${screen}`} style={theme}>
      <FloralBackground palette={data.palette} />
      <BackgroundMusic data={data} audioRef={audioRef} />
      <footer className="story-footer">
        <span className="footer-couple">
          {data.couple.groom} &amp; {data.couple.bride}
        </span>
        <span className="footer-credit">
          {data.story.footerLabel} by{" "}
          <img className="footer-logo" src={data.story.footerLogoUrl} alt="" />{" "}
          <a href={data.story.footerLinkUrl} target="_blank" rel="noreferrer">
            {data.story.footerLinkText}
          </a>
        </span>
      </footer>
      <div className="screen-transition" key={screen}>
        {screen === "opening" ? (
          <StoryOpeningScreen
            data={data}
            guestName={guestName}
            onBegin={() => {
              const playback = audioRef.current?.play();
              setScreen("welcome");
              playback?.catch(() => {});
            }}
          />
        ) : screen === "welcome" ? (
          <WelcomeScreen
            data={data}
            guestName={guestName}
            groomFirstName={groomFirstName}
            brideFirstName={brideFirstName}
            onOpen={() => setScreen("chat")}
          />
        ) : (
          <StoryFrame data={data} screen={screen} onBack={goBack}>
            {screen === "chat" && (
              <ChatScreen
                data={data}
                guestName={guestName}
                groomFirstName={groomFirstName}
                brideFirstName={brideFirstName}
                messageDeleted={messageDeleted}
                onUnsend={() => setMessageDeleted(true)}
                onContinue={() => setScreen("flashback")}
              />
            )}
            {screen === "flashback" && (
              <FlashbackScreen
                data={data}
                groomFirstName={groomFirstName}
                brideFirstName={brideFirstName}
                onContinue={() => setScreen("photos")}
              />
            )}
            {screen === "photos" && (
              <PhotoStoryScreen
                data={data}
                onContinue={() => setScreen("countdown")}
              />
            )}
            {screen === "countdown" && (
              <CountdownScreen
                data={data}
                now={now}
                onContinue={() => setScreen("forever")}
              />
            )}
            {screen === "forever" && (
              <ForeverScreen
                data={data}
                onContinue={() => setScreen("messages")}
              />
            )}
            {screen === "messages" && (
              <MessagesScreen
                data={data}
                onContinue={() => setScreen("guest-message")}
              />
            )}
            {screen === "guest-message" && (
              <GuestMessageScreen
                data={data}
                onContinue={() => setScreen("event-details")}
              />
            )}
            {screen === "event-details" && (
              <EventDetailsScreen
                data={data}
                onContinue={() => setScreen("rsvp")}
              />
            )}
            {screen === "rsvp" && (
              <RsvpScreen data={data} guestName={guestName} />
            )}
          </StoryFrame>
        )}
      </div>
    </main>
  );
}

export default App;
