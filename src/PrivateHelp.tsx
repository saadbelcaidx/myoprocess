import { useEffect } from 'react';
import { track } from '@vercel/analytics';

export default function PrivateHelp() {
  useEffect(() => {
    document.title = 'Private Help With Saad';
  }, []);

  return (
    <>
      <header className="brandbar">
        <div className="brandbar-inner">
          <a href="/" className="wordmark">myoProcess</a>
          <span className="brandbar-tag">Saad Belcaid — Private</span>
        </div>
      </header>

      <main>
        <section className="hero">
          <p className="tagline">Private · 3 spots</p>
          <h1>I'm taking on 3 people directly.</h1>
        </section>

        <div className="note">
          <p>
            Quick context: myoProcess did $244,688 last month, and I spent a
            grand total of 1 hour and 43 minutes operating the business (yes, I
            actually timed it!).
          </p>
          <p>
            There's a team running it now, an investor came in, and for the
            first time in probably 3 years, I have a ridiculous amount of free
            time.
          </p>
          <p>And this is what I want to spend some of that time on.</p>
          <p>
            Taking someone who already understands the system and helping them
            get to the income they're actually after, a lot faster than they'd
            get there on their own.
          </p>
        </div>

        <hr className="divider" />

        <section className="section">
          <div className="note">
            <h2>So what does this actually look like?</h2>
            <p>
              It's considerably more hands-on than what we do inside SSM.
            </p>
            <p>
              In short, you get to copy the system I'm using right now. 8
              customers, generating an average of $30,586/month per customer, on
              6–12 month contracts. And when you get stuck on something on a
              Tuesday, you get the solution an hour later.
            </p>
            <h2>Who is this for?</h2>
            <p>
              People who already understand the business model and have a
              specific income they want to get to (think: “Saad, I'm only making
              $xk/month and I want to get to $30k/month”).
            </p>
            <p>
              I'm taking on 3 people because I want to be involved in all three
              businesses.
            </p>
            <p>
              If that's you, message me. Tell me where you're at and what you're
              trying to get to. We'll take it from there.
            </p>
          </div>
          <a
            href="/go-skool"
            target="_blank"
            rel="noreferrer noopener"
            className="dm-button"
            onClick={() => track('private_help_dm_click')}
          >
            Message me on Skool →
          </a>
        </section>

        <footer className="foot">
          <span>myoProcess · Saad Belcaid</span>
          <span className="geo">Cyprus · New York · Remote</span>
          <span className="right">© 2026</span>
        </footer>
      </main>
    </>
  );
}
