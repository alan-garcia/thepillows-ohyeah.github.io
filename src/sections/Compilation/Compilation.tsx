import './Compilation.css';

const Compilation = () => {
  return (
    <section id="tp-compilation" className="section section--surface">
      <header className="tp-overall__heading">
        <h2 className="tp-overall__title">'Oh yeah' examples compilation</h2>
      </header>

      <article id="tp-compilation__description" className="container">
        <p>
          The band is known, among other things, for the countless times its lead singer, Sawao Yamanaka, says <strong><em>"yeah"</em></strong> (often as part of an "oh yeah") throughout their songs.
        </p>

        <p>
          On this page, you'll find a series of charts analyzing and counting every occurrence of "yeah" across the band's discography. For consistency, the analysis counts <strong>each occurrence of the word "yeah" individually, rather than treating "oh yeah" as a separate expression.</strong>
        </p>

        <p>
          The videos below were created by {' '}
          <a
            href="https://www.youtube.com/user/sononamida/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit @sononamida on YouTube"
          >
            @sononamida
          </a>
          . Please consider watching them directly on YouTube to support the original creator.
        </p>

        <div id="tp-compilation__videos">
          <div className="tp-video">
            <iframe
              src="https://www.youtube.com/embed/Y08_zl7Qhdg"
              title="Compilation video of the 'Oh yeah' catchphrase from Sawao Yamanaka at the 916 live 2004"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="tp-video">
            <iframe
              src="https://www.youtube.com/embed/z3mqVlymwVA"
              title="Compilation video of the 'Oh yeah' catchphrase from Sawao Yamanaka at the 'Lostman Go To America' concert in the USA, 2006"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </article>
    </section>
  );
};

export default Compilation;
