import './Header.css';

const Header = () => {
  return (
    <header className="tp-hero">
      <div className="tp-hero__content">
        <p className="tp-hero__eyebrow">the pillows · 1989 — 2025</p>

        <h1 className="tp-hero__title">
          OH <span>YEAH?</span>
        </h1>

        <h2 className="tp-hero__lead">
          Do you know me!?
          <br />
          Our name is{' '}
          <a href="https://en.wikipedia.org/wiki/The_Pillows" target="_blank" rel="noopener noreferrer">
            the pillows
          </a>
          , OK?
        </h2>

        <div className="tp-hero__actions">
          <a className="tp-hero__cta" href="#tp-disbanded">
            Read the farewell
            <span aria-hidden="true">↓</span>
          </a>
          <a className="tp-hero__link" href="#tp-ranking-songs">
            Explore the yeahs
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
