"use client";

export default function SiteHeader() {
  return (
    <header>
      <div className="header-inner">
        <a href="/" className="brand">
          M1ll7tech Studio
        </a>

        <nav className="menu">
          <button className="menu-trigger">Menu</button>

          <div className="menu-dropdown">
            <a href="/">Home</a>
            <a href="/#projects">Projects</a>
        

            {/*
            <a href="/fundraising">Fundraising</a>
            <a href="/extras">Extras</a>
            <a href="/boards">Public message board</a>
            */}
          </div>
        </nav>
      </div>
    </header>
  );
}
