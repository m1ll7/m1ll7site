// app/page.js

export default function HomePage() {
  return (
    <div className="page">
<header>
  <div className="header-inner">
    <div className="brand">M1ll7 Studio</div>

    <nav className="menu">
  <button className="menu-trigger">
    Menu
  </button>

  <div className="menu-dropdown">
    <a href="/projects">Projects</a>
    {/*<a href="/fundraising">Fundraising</a>
    <a href="/extras">Extras</a>
    <a href="/boards">Public message board</a>*/}
  </div>
</nav>

  </div>
</header>




      <main>
        {/* homepage intro image */}
         <section id="home-hero" className="hero-media">
    <img
      className="hero-image"
      src="/home/pillowcin.jpg"
      alt="Hero should be here"
    />
  </section>

  {/* FEATURE LINKS */}
<section className="home-features">
  <a href="/pillows" className="feature-tile">
    <img
      src="/home/dualpillows.jpg"
      alt="Pillows collection"
      className="feature-image"
    />
    <div className="feature-label">
      <div className="feature-title">Pillows</div>
    </div>
  </a>

  <a href="/building" className="feature-tile">
    <img
      src="/home/city2.jpg"
      alt="Paper Building"
      className="feature-image"
    />
    <div className="feature-label">
      <div className="feature-title">Building</div>
    </div>
  </a>
</section>


        <div className="shell">
          {/* SHOP / INDEX SECTION ONLY */}
          
        </div>
      </main>

    <footer>
  <div className="footer-inner">
    <div className="footer-left">m1ll7 Tech Designs</div>
    <div className="footer-middle">milly.tech@outlook.com</div>
    <a
  href="https://www.instagram.com/m1ll7y/"
  className="footer-right"
  target="_blank"
  rel="noopener noreferrer"
>
  Instagram
</a>

  </div>
</footer>

    </div>
  );
}
