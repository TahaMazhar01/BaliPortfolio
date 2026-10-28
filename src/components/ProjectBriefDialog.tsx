export default function ProjectBriefDialog() {
  return (
    <dialog
      className="contact-dialog"
      id="contact-dialog"
      aria-labelledby="contact-dialog-title"
    >
      <button
        className="dialog-close"
        data-close-dialog
        aria-label="Close project brief"
      >
        <svg>
          <use href="#i-close" />
        </svg>
      </button>
      <div className="brief-heading">
        <p className="eyebrow">LET’S BUILD WHAT’S NEXT.</p>
        <h2 id="contact-dialog-title">
          TELL US ABOUT
          <br />
          YOUR NEXT IDEA.
        </h2>
        <p>A few details are a good place to start.</p>
      </div>
      <form id="project-brief">
        <div className="field-grid">
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              placeholder="How should we call you?"
              required
              maxLength={100}
            />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              maxLength={254}
            />
          </label>
        </div>
        <label>
          What are you thinking about?
          <select name="service">
            <option>Website</option>
            <option>Custom software</option>
            <option>AI &amp; automation</option>
            <option>Mobile app</option>
            <option>VoIP &amp; connected systems</option>
            <option>Let's figure it out together</option>
          </select>
        </label>
        <label>
          A little about your project
          <textarea
            name="message"
            placeholder="The idea, the problem to solve, or what you'd like to improve…"
            rows={4}
            required
            maxLength={3000}
            defaultValue={""}
          />
        </label>
        <button className="button brief-submit" type="submit">
          Prepare my email{" "}
          <svg>
            <use href="#i-up" />
          </svg>
        </button>
        <p className="form-note">
          Creates an email draft for support@goconnectivo.com. You review and
          send it from your email app.
        </p>
      </form>
      <div className="brief-ready" id="brief-ready" hidden>
        <div className="ready-check">
          <svg>
            <use href="#i-check" />
          </svg>
        </div>
        <h3>Your brief is ready.</h3>
        <p>
          Open your email app to review and send it. You can also copy the brief
          if you prefer.
        </p>
        <div className="ready-actions">
          <a
            className="button"
            id="open-email"
            href="mailto:support@goconnectivo.com"
          >
            Open email app{" "}
            <svg>
              <use href="#i-up" />
            </svg>
          </a>
          <button className="button button-outline" id="copy-brief">
            Copy brief
          </button>
        </div>
        <button className="text-link" id="edit-brief">
          Edit my brief{" "}
          <svg>
            <use href="#i-arrow" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
