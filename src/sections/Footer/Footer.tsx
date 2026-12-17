import './Footer.css';

const Footer = () => {
  return (
    <footer className="tp-footer">
      <div className="tp-footer__inner container">
        <div className="tp-footer__brand">
          <h2 className="tp-footer__logo">the pillows</h2>
          <p>Source: My boredom due to COVID-19 crisis.</p>
        </div>

        <div className="tp-footer__meta">
          <a className="tp-footer__top" href="#main-content">
            Back to top <span aria-hidden="true">↑</span>
          </a>
          <p>
            With <span className="tp-footer__heart" aria-hidden="true">💛</span> from
            Spain
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
