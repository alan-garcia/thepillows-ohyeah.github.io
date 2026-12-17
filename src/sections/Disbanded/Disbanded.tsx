import './Disbanded.css';

const Disbanded = () => {
  return (
    <section id="tp-disbanded" className="section">
      <header className="tp-overall__heading">
        <h2 className="tp-overall__title">Disbanded notice</h2>
      </header>

      <article id="tp-disbanded__description" className="container">
        <p>
          the pillows officially disbanded on January 31 of 2025 (1989.9.16 — 2025.1.31),
          during their <strong>'LOSTMAN GO TO CITY 2024-2025'</strong> last tour.
        </p>

        <p>You can read the band's official statement regarding this matter here:</p>

        <div id="tp-disbanded__notice">
          <figure>
            <img
              src="/the-pillows-disbanded-message-japanese.png"
              alt="the pillows disband message in Japanese"
              loading="lazy"
            />
            <figcaption>Original notice · Japanese</figcaption>
          </figure>

          <figure>
            <img
              src="/the-pillows-disbanded-message-english.png"
              alt="the pillows disband message in English"
              loading="lazy"
            />
            <figcaption>Official notice · English</figcaption>
          </figure>
        </div>

        <p className="tp-disbanded__source">
          Source:{' '}
          <a
            href="https://x.com/thepillowsJPN/status/1885523472266264741"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View the pillows disband notice on Twitter/X (@thepillowsJPN)"
          >
            @thepillowsJPN
          </a>
        </p>

        <div id="tp-disbanded__quote">
          <div>
            <blockquote>
              <p>
                'I believe good music has no borders, no race, and is timeless! And I can
                play good music for you!'
              </p>
            </blockquote>
            <p className="tp-disbanded__cite">
              — Sawao Yamanaka, <cite>Delicious Bump Tour in USA (2005)</cite>
            </p>

            <div className="video-container">
              <iframe
                src="https://www.youtube.com/embed/kyaUYJLz61k?start=209"
                title="Sawao Yamanaka quote from the Delicious Bump Tour in USA (2005)"
                allowFullScreen
                loading="lazy"
                style={{ border: 'none' }}
              />
            </div>

            <p>
              Thanks to the author{' '}
              <a
                href="https://www.youtube.com/user/funnybunnyking/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit @funnybunnyking on YouTube"
              >
                @funnybunnyking
              </a>
              . Watch it directly from YouTube as appreciation.
            </p>
          </div>
        </div>

        <div id="tp-disbanded__farewell">
          <p>
            Thank you so much for these wonderful 35 years, we will never forget this
            great legendary rock band!
          </p>

          <h3 className="text-center">OH YEAH? 🎸</h3>
        </div>
      </article>
    </section>
  );
};

export default Disbanded;
