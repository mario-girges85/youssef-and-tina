import { useState } from "react";

const RSVP_ENDPOINT = `${import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || ""}/youssef-tina/add`;

function RsvpScreen({ data, guestName }) {
  const initialName = guestName === data.story.guestFallback ? "" : guestName;
  const [form, setForm] = useState({
    attending: "yes",
    name: initialName,
    companions: "0",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (!import.meta.env.VITE_API_BASE_URL) {
      setStatus("unconfigured");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(RSVP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, companions: Number(form.companions) }),
      });
      if (!response.ok) throw new Error("Unable to submit RSVP");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="rsvp-screen" aria-label="RSVP form">
      <p className="rsvp-kicker">{data.story.rsvpKicker}</p>
      <h1>{data.story.rsvpTitle}</h1>
      {status === "sent" ? (
        <div className="rsvp-confirmation" role="status">
          <span aria-hidden="true">✿</span>
          <h2>
            {form.attending === "yes"
              ? data.story.rsvpThanks
              : data.story.rsvpDeclineThanks.replace("{name}", form.name)}
          </h2>
          {form.attending === "yes" && <p>{data.story.rsvpClosing}</p>}
          <p className="rsvp-sweet-dreams">
            - Sweet dreams for the little kids -
          </p>
        </div>
      ) : (
        <form className="rsvp-form" onSubmit={submit}>
          <fieldset className="attendance-options">
            <legend>{data.story.attendanceLabel}</legend>
            <label className={form.attending === "yes" ? "chosen" : ""}>
              <input
                type="radio"
                name="attending"
                value="yes"
                checked={form.attending === "yes"}
                onChange={() => update("attending", "yes")}
              />
              {data.story.acceptLabel}
            </label>
            <label className={form.attending === "no" ? "chosen" : ""}>
              <input
                type="radio"
                name="attending"
                value="no"
                checked={form.attending === "no"}
                onChange={() => update("attending", "no")}
              />
              {data.story.declineLabel}
            </label>
          </fieldset>
          <label className="form-field">
            {data.story.nameLabel}
            <input
              required
              autoComplete="name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
            />
          </label>
          {form.attending === "yes" && (
            <label className="form-field">
              {data.story.companionsLabel}
              <input
                type="number"
                min="0"
                max="10"
                value={form.companions}
                onChange={(event) => update("companions", event.target.value)}
              />
            </label>
          )}
          <label className="form-field">
            {data.story.messageLabel} <span>{data.story.optionalLabel}</span>
            <textarea
              rows="3"
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
            />
          </label>
          {status === "error" && (
            <p className="form-feedback" role="alert">
              {data.story.rsvpError}
            </p>
          )}
          {status === "unconfigured" && (
            <p className="form-feedback" role="alert">
              {data.story.rsvpNotConfigured}
            </p>
          )}
          <button
            className="unsend-button"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending"
              ? data.story.sendingLabel
              : data.story.submitLabel}
          </button>
        </form>
      )}
    </section>
  );
}

export default RsvpScreen;
