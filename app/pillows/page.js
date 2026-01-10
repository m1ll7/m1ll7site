"use client";

// app/pillows/page.js

import { useState } from "react";
import Lightbox from "../components/Lightbox";

export default function PillowsPage() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <div className="shell">
      {/* Lightbox overlay */}
      <Lightbox
        src={activeImage}
        alt="Expanded view"
        onClose={() => setActiveImage(null)}
      />

      <header className="page-header">
        <div className="page-title">Pillows</div>
        <div className="page-subtitle">
          Five pillows derived from a painting called The Red Moon Star.  Originally released as 'Painting Fabrics: Red Moon Star' under Counterfeitends, each pillow shows a variation of the same figure, with the star recurring across the collection. Hand sewn, constructed from cactus leather.
        </div>
      </header>

      {/* Pillow 01 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 01</div>

        <div className="pillow-grid">
          <img
            className="pillow-feature"
            src="/pillows/p1.01.jpg"
            alt="Pillow 01 main"
            onClick={() => setActiveImage("/pillows/p1.01.jpg")}
          />

          <img
            className="pillow-thumb"
            src="/pillows/p1.08.jpg"
            alt="Pillow 01 detail 02"
            onClick={() => setActiveImage("/pillows/p1.08.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p1.03.jpg"
            alt="Pillow 01 detail 03"
            onClick={() => setActiveImage("/pillows/p1.03.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p1.04.jpg"
            alt="Pillow 01 detail 04"
            onClick={() => setActiveImage("/pillows/p1.04.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p1.05.jpg"
            alt="Pillow 01 detail 05"
            onClick={() => setActiveImage("/pillows/p1.05.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p1.06.jpg"
            alt="Pillow 01 detail 06"
            onClick={() => setActiveImage("/pillows/p1.06.jpg")}
          />
        </div>
      </section>

      {/* Pillow 02 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 02</div>

        <div className="pillow-grid">
          <img
            className="pillow-feature"
            src="/pillows/p2.01.jpg"
            alt="Pillow 02 main"
            onClick={() => setActiveImage("/pillows/p2.01.jpg")}
          />

          <img
            className="pillow-thumb"
            src="/pillows/p2.02.jpg"
            alt="Pillow 02 detail 02"
            onClick={() => setActiveImage("/pillows/p2.02.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p2.03.jpg"
            alt="Pillow 02 detail 03"
            onClick={() => setActiveImage("/pillows/p2.03.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p2.04.jpg"
            alt="Pillow 02 detail 04"
            onClick={() => setActiveImage("/pillows/p2.04.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p2.05.jpg"
            alt="Pillow 02 detail 05"
            onClick={() => setActiveImage("/pillows/p2.05.jpg")}
          />
        </div>
      </section>

      {/* Pillow 03 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 03</div>

        <div className="pillow-grid">
          <img
            className="pillow-feature"
            src="/pillows/p3.01.jpg"
            alt="Pillow 03 main"
            onClick={() => setActiveImage("/pillows/p3.01.jpg")}
          />

          <img
            className="pillow-thumb"
            src="/pillows/p3.02.jpg"
            alt="Pillow 03 detail 02"
            onClick={() => setActiveImage("/pillows/p3.02.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p3.03.jpg"
            alt="Pillow 03 detail 03"
            onClick={() => setActiveImage("/pillows/p3.03.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p3.04.jpg"
            alt="Pillow 03 detail 04"
            onClick={() => setActiveImage("/pillows/p3.04.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p3.05.jpg"
            alt="Pillow 03 detail 05"
            onClick={() => setActiveImage("/pillows/p3.05.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p3.06.jpg"
            alt="Pillow 03 detail 06"
            onClick={() => setActiveImage("/pillows/p3.06.jpg")}
          />
        </div>
      </section>

      {/* Pillow 04 */}
      <section className="pillow-block">
        <div className="pillow-block-title">Pillow 04</div>

        <div className="pillow-grid">
          <img
            className="pillow-feature"
            src="/pillows/p4.01.jpg"
            alt="Pillow 04 main"
            onClick={() => setActiveImage("/pillows/p4.01.jpg")}
          />

          <img
            className="pillow-thumb"
            src="/pillows/p4.02.jpg"
            alt="Pillow 04 detail 02"
            onClick={() => setActiveImage("/pillows/p4.02.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p4.03.jpg"
            alt="Pillow 04 detail 03"
            onClick={() => setActiveImage("/pillows/p4.03.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p4.04.jpg"
            alt="Pillow 04 detail 04"
            onClick={() => setActiveImage("/pillows/p4.04.jpg")}
          />
          <img
            className="pillow-thumb"
            src="/pillows/p4.05.jpg"
            alt="Pillow 04 detail 05"
            onClick={() => setActiveImage("/pillows/p4.05.jpg")}
          />
        </div>
      </section>

      {/* More images */}
      <section className="building-block">
        <div className="building-block-title">more images</div>

        <div className="building-grid building-grid--free">
          <img
            className="building-img"
            src="/pillows/rms01.jpg"
            alt="Red Moon Star 01"
            onClick={() => setActiveImage("/pillows/rms01.jpg")}
          />
          <img
            className="building-img"
            src="/pillows/rms02.jpg"
            alt="Red Moon Star 02"
            onClick={() => setActiveImage("/pillows/rms02.jpg")}
          />
          <img
            className="building-img"
            src="/pillows/rms03.jpg"
            alt="Red Moon Star 03"
            onClick={() => setActiveImage("/pillows/rms03.jpg")}
          />
        </div>
      </section>
    </div>
  );
}
